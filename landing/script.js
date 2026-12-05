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
    let active = false;
    for (const img of shot.querySelectorAll(".shot-image")) {
      const selected = img.dataset.scheme === (dark ? "dark" : "light");
      if (selected && !img.hasAttribute("src")) img.src = img.dataset.src;
      const ready = selected && img.complete && img.naturalWidth > 0;
      img.classList.toggle("is-active", ready);
      active ||= ready;
    }
    shot.querySelector(".mock").hidden = active;
    shot.setAttribute(
      "aria-label",
      `${shot.dataset.shot} view ${active ? "screenshot" : "illustration"}`,
    );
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
