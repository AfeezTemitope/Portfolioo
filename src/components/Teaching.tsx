import { teaching } from "../data"

export default function Teaching() {
  return (
    <section id="teaching" aria-labelledby="teaching-heading" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 id="teaching-heading" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Teaching &amp; mentoring
        </h2>
        <ul className="mt-8 max-w-[68ch] space-y-4">
          {teaching.map((t) => (
            <li key={t.text} className="relative pl-5 text-lg leading-relaxed text-ink-soft">
              <span aria-hidden className="absolute top-[0.6em] left-0 h-2 w-2 bg-danfo" />
              {t.text}
              {t.href && (
                <>
                  {" "}
                  <a
                    href={t.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink underline decoration-danfo decoration-2 underline-offset-4 hover:decoration-ink"
                  >
                    {t.hrefLabel}
                  </a>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
