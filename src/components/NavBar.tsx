import { useState } from "react"
import { Menu, X } from "lucide-react"
import { profile } from "../data"

const links = [
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
]

export default function NavBar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur" aria-label="Main">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          Afeez Bello
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] text-ink-soft hover:text-ink hover:underline underline-offset-4">
              {l.label}
            </a>
          ))}
          <a
            href={profile.cv}
            download
            className="rounded-md bg-ink px-4 py-2 text-[15px] font-medium text-paper hover:bg-ink-soft"
          >
            Download CV
          </a>
        </div>

        <button
          className="-mr-2 p-2 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-rule bg-paper px-5 pb-5 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-rule py-3 text-lg"
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.cv}
            download
            className="mt-4 block rounded-md bg-ink px-4 py-3 text-center font-medium text-paper"
          >
            Download CV
          </a>
        </div>
      )}
    </nav>
  )
}
