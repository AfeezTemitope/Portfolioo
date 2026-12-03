import { ArrowUpRight } from "lucide-react"
import { caseStudies } from "../data"

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-rule bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 id="work-heading" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Selected work
        </h2>
        <p className="mt-3 max-w-[60ch] text-lg text-muted">
          Systems with real users, real money or real records behind them.
        </p>

        <div className="mt-12">
          {caseStudies.map((c) => (
            <article key={c.name} className="grid gap-6 border-t border-rule py-12 md:grid-cols-[18rem_1fr] md:gap-12">
              <div>
                {c.logo && (
                  <img src={c.logo} alt="" width={64} height={64} loading="lazy" className="mb-4 h-16 w-16 object-contain" />
                )}
                <h3 className="font-display text-2xl leading-tight font-bold sm:text-3xl">{c.name}</h3>
                <p className="mt-2 text-ink-soft">{c.role}</p>
                <p className="text-muted">{c.dates}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
                  {c.stack.map((s) => (
                    <li key={s} className="rounded-sm bg-paper px-2 py-1 text-sm text-ink-soft">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="max-w-[68ch]">
                <p className="text-lg leading-relaxed">{c.summary}</p>
                <ul className="mt-5 space-y-3">
                  {c.points.map((p) => (
                    <li key={p} className="relative pl-5 leading-relaxed text-ink-soft">
                      <span aria-hidden className="absolute top-[0.6em] left-0 h-2 w-2 bg-danfo" />
                      {p}
                    </li>
                  ))}
                </ul>
                {c.images && (
                  <div className={`mt-6 grid gap-3 ${c.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
                    {c.images.map((img) => (
                      <img
                        key={img.src}
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        width={img.width}
                        height={img.height}
                        className={`w-full rounded-sm border border-rule ${img.width < 800 ? "max-w-md" : ""}`}
                      />
                    ))}
                  </div>
                )}
                {c.href && (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1 font-medium underline decoration-danfo decoration-2 underline-offset-4 hover:decoration-ink"
                  >
                    {c.hrefLabel}
                    <ArrowUpRight size={18} aria-hidden />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
