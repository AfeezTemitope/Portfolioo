import { board, profile, type Status } from "../data"

const statusStyle: Record<Status, string> = {
  Building: "text-danfo",
  Live: "text-[#7ee2a8]",
  "On retainer": "text-[#7ee2a8]",
  "Handed over": "text-white/70",
}

export default function Hero() {
  return (
    <header id="top" className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-20">
      <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4">
            <img
              src="/fallback.webp"
              alt="Afeez Temitope Bello"
              width={72}
              height={72}
              className="h-[72px] w-[72px] shrink-0 rounded-full object-cover object-[50%_15%] md:hidden"
            />
            <p className="text-[15px] text-muted">
              {profile.title}, {profile.location}
            </p>
          </div>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.03em] sm:text-7xl">
            Afeez Temitope
            <br />
            Bello
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-ink-soft">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.cv}
              download
              className="rounded-md bg-ink px-5 py-3 font-medium text-paper hover:bg-ink-soft"
            >
              Download CV
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md border border-ink px-5 py-3 font-medium hover:bg-ink hover:text-paper"
            >
              Email me
            </a>
          </div>
        </div>

        <img
          src="/fallback.webp"
          alt="Afeez Temitope Bello"
          width={260}
          height={325}
          fetchPriority="high"
          className="hidden aspect-[4/5] w-[260px] rounded-sm object-cover object-top md:block"
        />
      </div>

      {/* The status board: what's running right now */}
      <section aria-labelledby="board-heading" className="mt-14 overflow-hidden rounded-md bg-ink text-white shadow-[0_2px_0_#0b1428]">
        <div className="flex items-center justify-between border-b-4 border-danfo px-5 py-3 sm:px-6">
          <h2 id="board-heading" className="font-display text-lg font-bold text-danfo">
            On the board
          </h2>
          <span className="text-sm text-white/60">Updated December 2026</span>
        </div>
        <ul>
          {board.map((row, i) => {
            const name = row.href ? (
              <a href={row.href} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                {row.name}
              </a>
            ) : (
              row.name
            )
            return (
              <li
                key={row.name}
                className="board-row grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-white/10 px-5 py-4 last:border-b-0 sm:grid-cols-[12rem_1fr_9rem] sm:px-6"
                style={{ animationDelay: `${200 + i * 140}ms` }}
              >
                <span className="font-display text-xl font-bold">{name}</span>
                <span className={`text-right font-medium sm:order-last ${statusStyle[row.status]}`}>{row.status}</span>
                <span className="col-span-2 text-white/75 sm:col-span-1">{row.what}</span>
              </li>
            )
          })}
        </ul>
      </section>
    </header>
  )
}
