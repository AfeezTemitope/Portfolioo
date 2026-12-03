// Used at build time only: renders the page to HTML so search engines
// and link previews see the full content without running JavaScript.
import { StrictMode } from "react"
import { renderToString } from "react-dom/server"
import App from "./App"

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
