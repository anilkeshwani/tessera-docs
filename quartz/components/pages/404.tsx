import { i18n } from "../../i18n"
import {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "../types"

const NotFound: QuartzComponent = ({ cfg }: QuartzComponentProps) => {
  const baseDir = "./"

  return (
    <article class="popover-hint">
      <h1>Page not found</h1>
      <p>{i18n(cfg.locale).pages.error.notFound}</p>
      <a href={baseDir}>{i18n(cfg.locale).pages.error.home}</a>
    </article>
  )
}

export default (() => NotFound) satisfies QuartzComponentConstructor
