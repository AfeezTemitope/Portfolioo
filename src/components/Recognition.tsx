import { mentions, testimonials } from "../recognition"

// Hidden entirely until src/recognition.ts has at least one item
export default function Recognition() {
  if (!testimonials.length && !mentions.length) return null

  return (
    <section id="recognition" aria-labelledby="recognition-heading" className="border-t border-rule bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 id="recognition-heading" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Recognition
        </h2>

        {testimonials.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={`${t.name}-${t.quote.slice(0, 20)}`} className="border-l-4 border-danfo bg-paper p-6">
                <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-4">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-ink-soft">
                    {t.role}, {t.organisation}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {mentions.length > 0 && (
          <>
            <h3 className="mt-12 font-display text-2xl font-bold">Talks, press and awards</h3>
            <ul className="mt-4 divide-y divide-rule border-y border-rule">
              {mentions.map((m) => {
                const inner = (
                  <>
                    <span>
                      <span className="font-semibold">{m.title}</span>
                      <span className="block text-ink-soft">{m.organisation}</span>
                    </span>
                    <span className="text-muted sm:text-right">{m.date}</span>
                  </>
                )
                const cls = "grid gap-1 py-4 sm:grid-cols-[1fr_10rem] sm:gap-6"
                return (
                  <li key={`${m.title}-${m.date}`}>
                    {m.link ? (
                      <a href={m.link} target="_blank" rel="noopener noreferrer" className={`${cls} group hover:bg-paper`}>
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}
