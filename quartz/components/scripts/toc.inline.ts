document.addEventListener("nav", () => {
  const headings = Array.from(
    document.querySelectorAll<HTMLElement>("article h2[id], article h3[id]"),
  )
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc a[data-for]"))
  let pending = false
  const update = () => {
    pending = false
    const current =
      headings.filter((heading) => heading.getBoundingClientRect().top <= 140).at(-1) ?? headings[0]
    for (const link of links) {
      const active = link.dataset.for === current?.id
      link.classList.toggle("in-view", active)
      if (active) link.setAttribute("aria-current", "location")
      else link.removeAttribute("aria-current")
    }
  }
  const scroll = () => {
    if (!pending) {
      pending = true
      requestAnimationFrame(update)
    }
  }
  update()
  window.addEventListener("scroll", scroll, { passive: true })
  window.addCleanup(() => window.removeEventListener("scroll", scroll))
})
