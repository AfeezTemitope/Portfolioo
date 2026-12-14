import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { writing } from "../data"

type Post = { title: string; link: string; date: string; excerpt: string }

const formatDate = (iso: string) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : ""

export default function Writing() {
  const [posts, setPosts] = useState<Post[]>([])

  // The latest posts come from /api/medium (a Netlify Function that reads the
  // Medium feed and is cached for 6 hours). Any failure leaves just the button.
  useEffect(() => {
    let cancelled = false
    fetch("/api/medium")
      .then((r) => (r.ok ? r.json() : { posts: [] }))
      .then((d: { posts?: Post[] }) => {
        if (!cancelled && Array.isArray(d.posts)) setPosts(d.posts.slice(0, 3))
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section id="writing" aria-labelledby="writing-heading" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 id="writing-heading" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Writing
        </h2>
        <p className="mt-3 max-w-[60ch] text-lg text-muted">{writing.intro}</p>

        {posts.length > 0 && (
          <ul className="mt-10 divide-y divide-rule border-y border-rule">
            {posts.map((p) => (
              <li key={p.link}>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-1 py-5 sm:grid-cols-[1fr_9rem] sm:gap-6"
                >
                  <span>
                    <span className="font-display text-xl font-bold group-hover:underline underline-offset-4">
                      {p.title}
                    </span>
                    {p.excerpt && (
                      <span className="mt-1 line-clamp-2 block max-w-[68ch] leading-relaxed text-ink-soft">{p.excerpt}</span>
                    )}
                  </span>
                  <span className="text-muted sm:text-right">{formatDate(p.date)}</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        <a
          href={writing.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-1 rounded-md border border-ink px-5 py-3 font-medium hover:bg-ink hover:text-paper"
        >
          Read on Medium
          <ArrowUpRight size={18} aria-hidden />
        </a>
      </div>
    </section>
  )
}
