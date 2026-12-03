import { ArrowUpRight } from "lucide-react"
import { otherProjects, stack } from "../data"

export default function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="border-t border-rule bg-panel">
      <div className="mx-auto grid max-w-6xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-2">
        <div>
          <h2 id="stack-heading" className="font-display text-4xl font-extrabold tracking-tight">
            What I work with
          </h2>
          <dl className="mt-8 space-y-5">
            {stack.map((s) => (
              <div key={s.group} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
                <dt className="font-semibold">{s.group}</dt>
                <dd className="leading-relaxed text-ink-soft">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight">Other projects</h2>
          <ul className="mt-8 divide-y divide-rule border-y border-rule">
            {otherProjects.map((p) => (
              <li key={p.name}>
                {p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-3 hover:bg-paper"
                  >
                    <span>
                      <span className="font-semibold group-hover:underline underline-offset-4">{p.name}</span>
                      <span className="block text-ink-soft">{p.what}</span>
                    </span>
                    <ArrowUpRight size={18} className="shrink-0 text-muted group-hover:text-ink" aria-label="Opens in a new tab" />
                  </a>
                ) : (
                  <div className="py-3">
                    <span className="font-semibold">{p.name}</span>
                    <span className="block text-ink-soft">{p.what}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
