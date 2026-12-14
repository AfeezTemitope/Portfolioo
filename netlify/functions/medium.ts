// Latest Medium posts for the Writing section, fetched on the server.
// Netlify's CDN keeps each answer for 6 hours, so Medium is asked at most every 6 hours.
// It never returns an error: if Medium can't be read, it returns no posts and the page
// shows only the "Read on Medium" button.

const FEED_URL = "https://medium.com/feed/@belloafeez28"
const MAX_POSTS = 3
const SIX_HOURS = 6 * 60 * 60

export type MediumPost = { title: string; link: string; date: string; excerpt: string }

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"))
  return m ? decode(m[1]).trim() : ""
}

const toText = (html: string) =>
  decode(
    html
      .replace(/<figure[\s\S]*?<\/figure>/gi, " ")
      .replace(/<h[1-6][\s\S]*?<\/h[1-6]>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim()

const excerptOf = (text: string, max = 180) => {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:\s]+$/, "") + "…"
}

export function parseFeed(xml: string): MediumPost[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/gi) ?? []
  return items
    .map((item) => {
      const link = tag(item, "link").split("?")[0]
      const pub = new Date(tag(item, "pubDate"))
      const body = tag(item, "content:encoded") || tag(item, "description")
      return {
        title: tag(item, "title"),
        link,
        date: Number.isNaN(pub.getTime()) ? "" : pub.toISOString(),
        excerpt: excerptOf(toText(body)),
      }
    })
    .filter((p) => p.title && /^https:\/\/([a-z0-9-]+\.)?medium\.com\//i.test(p.link))
    .slice(0, MAX_POSTS)
}

const json = (posts: MediumPost[], cacheSeconds: number) =>
  new Response(JSON.stringify({ posts }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      // Browsers always ask again; Netlify's CDN answers from its cache
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Netlify-CDN-Cache-Control": `public, durable, s-maxage=${cacheSeconds}, stale-while-revalidate=86400`,
    },
  })

export default async () => {
  try {
    const res = await fetch(FEED_URL, {
      headers: { "User-Agent": "afeeztemitope.com (writing section)", Accept: "application/rss+xml, application/xml" },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return json([], 600)
    return json(parseFeed(await res.text()), SIX_HOURS)
  } catch {
    // Medium unreachable: try again in 10 minutes rather than 6 hours
    return json([], 600)
  }
}

export const config = { path: "/api/medium" }
