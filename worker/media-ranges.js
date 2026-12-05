// Static assets answer a Range request with the whole file. Safari will not play
// a video from a server without byte ranges, so media goes through this Worker.
const MEDIA = /\.(mp4|webm)$/i;

function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (match[1] === "" && match[2] === "")) return null;
  let start;
  let end;
  if (match[1] === "") {
    start = Math.max(0, size - Number(match[2]));
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] === "" ? size - 1 : Math.min(Number(match[2]), size - 1);
  }
  return start > end || start >= size ? null : { start, end };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const range = request.headers.get("Range");
    if (!MEDIA.test(url.pathname) || (request.method !== "GET" && request.method !== "HEAD")) {
      return env.ASSETS.fetch(request);
    }

    const headers = new Headers(request.headers);
    headers.delete("Range");
    const asset = await env.ASSETS.fetch(new Request(request.url, { method: "GET", headers }));
    const out = new Headers(asset.headers);
    out.set("Accept-Ranges", "bytes");
    if (asset.status !== 200 || !range) {
      return new Response(request.method === "HEAD" ? null : asset.body, { status: asset.status, headers: out });
    }

    const body = await asset.arrayBuffer();
    const part = parseRange(range, body.byteLength);
    if (!part) {
      out.set("Content-Range", `bytes */${body.byteLength}`);
      return new Response(null, { status: 416, headers: out });
    }
    out.set("Content-Range", `bytes ${part.start}-${part.end}/${body.byteLength}`);
    out.set("Content-Length", String(part.end - part.start + 1));
    return new Response(request.method === "HEAD" ? null : body.slice(part.start, part.end + 1), { status: 206, headers: out });
  },
};
