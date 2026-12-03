import type React from "react"
import { useState } from "react"
import { profile, socials } from "../data"

type State = "idle" | "sending" | "sent"

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [company, setCompany] = useState("") // honeypot: hidden from people, bots fill it
  const [state, setState] = useState<State>("idle")
  const [error, setError] = useState<string | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2) return setError("Add your name so I know who to reply to.")
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Add a valid email address so I can reply.")
    if (message.trim().length < 10) return setError("Write a little more about what you need (at least 10 characters).")

    setError(null)
    setState("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim(), company }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setState("sent")
      setName("")
      setEmail("")
      setMessage("")
    } catch {
      setState("idle")
      setError(`The message didn't send. Try again, or email ${profile.email} directly.`)
    }
  }

  const field =
    "mt-1.5 w-full rounded-sm border border-rule bg-panel px-3 py-2.5 text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 id="contact-heading" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Hiring or building something?
          </h2>
          <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-ink-soft">
            I'm looking for full stack and backend roles, and I take on contract work. Send a message and I'll reply by email.
          </p>
          <dl className="mt-8 space-y-3">
            <div>
              <dt className="text-sm text-muted">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="text-lg font-medium underline decoration-danfo decoration-2 underline-offset-4">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Phone and WhatsApp</dt>
              <dd className="text-lg">{profile.phone}</dd>
            </div>
          </dl>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-ink-soft hover:text-ink hover:underline underline-offset-4">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} noValidate className="rounded-md border border-rule bg-panel p-6 sm:p-8">
          {state === "sent" ? (
            <div role="status" className="py-10">
              <p className="font-display text-2xl font-bold">Message sent</p>
              <p className="mt-2 text-ink-soft">Thanks. I'll reply to the email you gave.</p>
              <button type="button" onClick={() => setState("idle")} className="mt-6 underline underline-offset-4">
                Send another message
              </button>
            </div>
          ) : (
            <>
              <label htmlFor="name" className="block font-medium">
                Name
                <input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
              </label>
              <label htmlFor="email" className="mt-5 block font-medium">
                Email
                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={field} />
              </label>
              <input
                type="text"
                name="company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              <label htmlFor="message" className="mt-5 block font-medium">
                Message
                <textarea
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="The role or project, and when you'd like to talk"
                  className={field}
                />
              </label>
              {error && (
                <p role="alert" className="mt-4 border-l-4 border-danfo bg-danfo-soft px-3 py-2 text-ink">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={state === "sending"}
                className="mt-6 w-full rounded-md bg-ink px-5 py-3 font-medium text-paper hover:bg-ink-soft disabled:opacity-60"
              >
                {state === "sending" ? "Sending…" : "Send message"}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
