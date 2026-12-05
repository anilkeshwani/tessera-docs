document.addEventListener("nav", () => {
  // In-page navigation patches <source> in place, which does not change what a video plays.
  document.querySelectorAll("video").forEach((video) => video.load())
  const button = document.querySelector<HTMLButtonElement>(".menu-button")
  const drawer = document.querySelector<HTMLElement>("#site-navigation")
  if (!button || !drawer) return
  const close = drawer.querySelector<HTMLButtonElement>(".drawer-close")!
  const center = document.querySelector<HTMLElement>(".center")!
  const right = document.querySelector<HTMLElement>(".sidebar.right")
  const footer = document.querySelector<HTMLElement>("footer")
  const setOpen = (open: boolean, restore = true) => {
    document.documentElement.classList.toggle("navigation-open", open)
    button.setAttribute("aria-expanded", String(open))
    for (const element of [center, right, footer]) if (element) element.inert = open
    if (open) {
      drawer.setAttribute("role", "dialog")
      drawer.setAttribute("aria-modal", "true")
      close.focus()
    } else {
      drawer.removeAttribute("role")
      drawer.removeAttribute("aria-modal")
      if (restore) button.focus()
    }
  }
  setOpen(false, false)
  const toggle = () => setOpen(!document.documentElement.classList.contains("navigation-open"))
  const dismiss = () => setOpen(false)
  const keydown = (event: KeyboardEvent) => {
    if (!document.documentElement.classList.contains("navigation-open")) return
    if (event.key === "Escape") {
      event.preventDefault()
      dismiss()
    }
    if (event.key === "Tab") {
      const controls = Array.from(drawer.querySelectorAll<HTMLElement>("a[href], button")).filter(
        (element) => element.checkVisibility(),
      )
      const first = controls[0],
        last = controls.at(-1)
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
  }
  const resize = () => {
    if (window.innerWidth > 800) setOpen(false, false)
  }
  button.addEventListener("click", toggle)
  close.addEventListener("click", dismiss)
  document.addEventListener("keydown", keydown)
  window.addEventListener("resize", resize)
  window.addCleanup(() => {
    button.removeEventListener("click", toggle)
    close.removeEventListener("click", dismiss)
    document.removeEventListener("keydown", keydown)
    window.removeEventListener("resize", resize)
  })
})
