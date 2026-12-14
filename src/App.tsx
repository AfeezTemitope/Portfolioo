import "@fontsource-variable/bricolage-grotesque"
import "@fontsource/ibm-plex-sans/400.css"
import "@fontsource/ibm-plex-sans/500.css"
import "@fontsource/ibm-plex-sans/600.css"
import NavBar from "./components/NavBar"
import Hero from "./components/Hero"
import Work from "./components/Work"
import Experience from "./components/Experience"
import Stack from "./components/Stack"
import Contact from "./components/Contact"
import Writing from "./components/Writing"
import Teaching from "./components/Teaching"
import Recognition from "./components/Recognition"
import { footerSocials, profile, socials } from "./data"
import PWAInstallPrompt from "./components/PWAInstallPrompt"

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-danfo focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>
      <NavBar />
      <main id="main-content">
        <Hero />
        <Work />
        <Writing />
        <Experience />
        <Teaching />
        <Stack />
        <Recognition />
        <Contact />
      </main>
      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {profile.name}, Lagos</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Profiles">
            {socials
              .filter((s) => footerSocials.includes(s.label))
              .map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline underline-offset-4">
                    {s.label}
                  </a>
                </li>
              ))}
          </ul>
          <a href="#top" className="hover:text-ink hover:underline underline-offset-4">
            Back to top
          </a>
        </div>
      </footer>
      <PWAInstallPrompt />
    </div>
  )
}
