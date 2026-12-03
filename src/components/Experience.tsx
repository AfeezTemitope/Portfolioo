import { ChevronRight } from "lucide-react"
import { education, experience } from "../data"

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 id="experience-heading" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Experience
        </h2>
        <p className="mt-3 text-lg text-muted">Newest first. Open a role to see what I did there.</p>

        <ol className="mt-10 border-l-2 border-ink">
          {experience.map((job, i) => (
            <li key={job.title} className="relative pl-6 sm:pl-8">
              <span
                aria-hidden
                className={`absolute top-6 -left-[7px] h-3 w-3 rounded-full border-2 border-ink ${i === 0 ? "bg-danfo" : "bg-paper"}`}
              />
              <details className="group border-b border-rule py-4" open={i < 2}>
                <summary className="grid cursor-pointer gap-1 py-1 sm:grid-cols-[1fr_11rem] sm:gap-6">
                  <span>
                    <span className="flex items-start gap-2 font-display text-xl font-bold">
                      <ChevronRight size={20} className="chev mt-1 shrink-0 transition-transform" aria-hidden />
                      {job.title}
                    </span>
                    <span className="block pl-7 text-ink-soft">{job.org}</span>
                  </span>
                  <span className="pl-7 text-muted sm:pl-0 sm:text-right">{job.dates}</span>
                </summary>
                <ul className="mt-3 max-w-[68ch] space-y-2 pl-7">
                  {job.points.map((p) => (
                    <li key={p} className="list-disc leading-relaxed text-ink-soft marker:text-muted">
                      {p}
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ol>

        <h3 className="mt-16 font-display text-2xl font-bold">Education</h3>
        <dl className="mt-4 divide-y divide-rule border-y border-rule">
          {education.map((e) => (
            <div key={e.name} className="grid gap-1 py-4 sm:grid-cols-[1fr_8rem]">
              <dt>
                <span className="font-semibold">{e.name}</span>
                <span className="block text-ink-soft">{e.detail}</span>
              </dt>
              <dd className="text-muted sm:text-right">{e.dates}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
