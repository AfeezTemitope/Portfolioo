// Recognition: testimonials, and talks, press and awards.
// The section stays hidden until at least one item is added here. Only add real items.

export type Testimonial = {
  quote: string
  name: string
  role: string
  organisation: string
}

export type Mention = {
  title: string
  organisation: string
  date: string // e.g. "March 2026"
  link?: string
}

export const testimonials: Testimonial[] = []

// Talks, press and awards
export const mentions: Mention[] = []
