import { QuartzComponent, QuartzComponentConstructor } from "./types"

const TesseraHero: QuartzComponent = ({ fileData }) => {
  if (fileData.slug !== "index") return null
  return (
    <div class="tessera-hero" aria-hidden="true">
      <div class="tile-grid">
        {Array.from({ length: 25 }, (_, index) => (
          <span class={`tile tile-${index % 6}`} />
        ))}
      </div>
    </div>
  )
}

export default (() => TesseraHero) satisfies QuartzComponentConstructor
