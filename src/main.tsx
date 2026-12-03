import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import App from "./App.tsx"
import "./index.css"

const root = document.getElementById("root")!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The built site ships the page already rendered (see scripts/prerender.mjs),
// so React attaches to it. In `npm run dev` the root is empty and React renders it.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
