import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/footer.scss"
import { documentedVersion } from "../release"
import { version } from "../../package.json"
import { i18n } from "../i18n"

interface Options {
  links: Record<string, string>
}

export default ((opts?: Options) => {
  const Footer: QuartzComponent = ({ displayClass, cfg, fileData }: QuartzComponentProps) => {
    const year = new Date().getFullYear()
    const links = opts?.links ?? []
    const editPath = fileData.relativePath?.split("/").map(encodeURIComponent).join("/")
    return (
      <footer class={`${displayClass ?? ""}`}>
        <p>Documentation for Tessera {documentedVersion}</p>
        {editPath && (
          <p>
            <a href={`https://github.com/anilkeshwani/tessera-docs/edit/main/content/${editPath}`}>
              Edit this page
            </a>
          </p>
        )}
        <p>
          {i18n(cfg.locale).components.footer.createdWith}{" "}
          <a href="https://quartz.jzhao.xyz/">Quartz v{version}</a> © {year}
        </p>
        <p>Tessera is an independent project and is not affiliated with Obsidian.</p>
        <ul>
          {Object.entries(links).map(([text, link]) => (
            <li>
              <a href={link}>{text}</a>
            </li>
          ))}
        </ul>
      </footer>
    )
  }

  Footer.css = style
  return Footer
}) satisfies QuartzComponentConstructor
