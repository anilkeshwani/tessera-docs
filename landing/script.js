const root = document.documentElement;
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const toggle = document.querySelector(".theme-toggle");
const isDark = () =>
  root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;

function updateTheme() {
  const dark = isDark();
  toggle.setAttribute(
    "aria-label",
    `Switch to ${dark ? "light" : "dark"} mode`,
  );
  for (const shot of document.querySelectorAll("[data-shot]")) {
    for (const img of shot.querySelectorAll(".shot-image")) {
      const selected = img.dataset.scheme === (dark ? "dark" : "light");
      if (selected && !img.hasAttribute("src")) img.src = img.dataset.src;
      const ready = selected && img.complete && img.naturalWidth > 0;
      img.classList.toggle("is-active", ready);
    }
  }
}
for (const img of document.querySelectorAll(".shot-image")) {
  img.addEventListener("load", updateTheme);
  img.addEventListener("error", updateTheme);
}
toggle.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try {
    localStorage.setItem("tessera-theme", root.dataset.theme);
  } catch {}
  updateTheme();
});
systemTheme.addEventListener("change", updateTheme);
updateTheme();

document.querySelectorAll(".copy-command").forEach((button) => {
  button.addEventListener("click", async () => {
    const status = document.querySelector("#copy-status");
    const code = button.closest(".code-row").querySelector("code");
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = "Copied to clipboard.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Command selected. Press Cmd+C to copy.";
    }
  });
});

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const previews = [...document.querySelectorAll(".motion-preview")].map(
  (frame) => {
    const video = frame.querySelector("video");
    const button = frame.querySelector(".video-toggle");
    const action = button.querySelector("[data-video-action]");
    const label = video.getAttribute("aria-label").replace(", video tour", "");
    const state = {
      video,
      button,
      near: false,
      visible: false,
      intent: "auto",
      pending: false,
      failed: false,
    };
    video.muted = true;
    button.hidden = false;

    function updateButton() {
      if (state.failed) return;
      const playing = !video.paused;
      action.textContent = playing ? "Pause" : "Play";
      button.firstElementChild.textContent = playing ? "Ⅱ" : "▷";
      button.setAttribute(
        "aria-label",
        `${playing ? "Pause" : "Play"} video: ${label}`,
      );
    }
    state.load = () => {
      if (video.querySelector("source[src]")) return;
      for (const source of video.querySelectorAll("source"))
        source.src = source.dataset.src;
      video.load();
    };
    state.sync = () => {
      const allowed =
        state.visible &&
        !document.hidden &&
        state.intent !== "pause" &&
        (!reducedMotion.matches || state.intent === "play");
      if (!allowed) {
        video.pause();
        return;
      }
      if (!video.paused || state.pending || state.failed || video.error) return;
      state.load();
      state.pending = true;
      video
        .play()
        .catch((error) => {
          if (error.name !== "AbortError") state.intent = "pause";
        })
        .finally(() => {
          state.pending = false;
          updateButton();
        });
    };
    button.addEventListener("click", () => {
      state.intent = video.paused ? "play" : "pause";
      state.sync();
    });
    video.addEventListener("play", updateButton);
    video.addEventListener("pause", updateButton);
    const failedSources = new Set();
    let retries = 0;
    function showFallback() {
      // One decode or network failure should not cost the visitor the video.
      if (retries < 2) {
        retries += 1;
        failedSources.clear();
        video.load();
        state.sync();
        return;
      }
      state.failed = true;
      video.pause();
      // Drop the sources so the poster stays on screen instead of an empty frame.
      for (const source of video.querySelectorAll("source")) source.remove();
      video.load();
      button.disabled = true;
      action.textContent = "Unavailable";
      button.setAttribute("aria-label", `Video unavailable: ${label}`);
      frame.querySelector(".video-status").textContent =
        "Video unavailable. Open the tour using the adjacent link.";
    }
    video.addEventListener("error", () => {
      if (video.querySelector("source[src]") || video.hasAttribute("src")) showFallback();
    });
    for (const source of video.querySelectorAll("source")) {
      source.addEventListener("error", () => {
        // A source that has no src yet also fires error; only a real failed load counts.
        if (!source.hasAttribute("src")) return;
        failedSources.add(source);
        if (failedSources.size === video.querySelectorAll("source").length)
          showFallback();
      });
    }
    return state;
  },
);

if ("IntersectionObserver" in window) {
  const states = new Map(previews.map((state) => [state.video, state]));
  const nearby = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const state = states.get(entry.target);
        state.near = entry.isIntersecting;
        if (state.near && !reducedMotion.matches) state.load();
      }
    },
    { rootMargin: "240px 0px" },
  );
  const visible = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const state = states.get(entry.target);
        state.visible = entry.isIntersecting && entry.intersectionRatio >= 0.12;
        state.sync();
      }
    },
    { threshold: [0, 0.12] },
  );
  for (const { video } of previews) {
    nearby.observe(video);
    visible.observe(video);
  }
} else {
  for (const state of previews) {
    state.visible = true;
    state.intent = "pause";
  }
}
reducedMotion.addEventListener("change", () => {
  for (const state of previews) {
    state.intent = "auto";
    if (state.near && !reducedMotion.matches) state.load();
    state.sync();
  }
});
document.addEventListener("visibilitychange", () => {
  for (const state of previews) state.sync();
});
