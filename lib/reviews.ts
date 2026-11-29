export type Review = {
  id: string
  name: string
  rating: number | null
  text: string
  /** Sortable date; may be unparseable for imported reviews */
  createdAt: string
  /** Shown instead of a formatted createdAt when present */
  dateLabel?: string
  source?: 'justdial'
}

// Keeps letters of every script (English, Tamil, ...) plus digits and emoji
const normalize = (value: string) =>
  value.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]+/gu, '')

const LONG_ENOUGH = 20

function sameReview(a: Review, b: Review): boolean {
  if (normalize(a.name) !== normalize(b.name)) return false

  const x = normalize(a.text)
  const y = normalize(b.text)
  const [short, long] = x.length <= y.length ? [x, y] : [y, x]

  // Short text such as "Good service" is only a duplicate on the same date
  if (short.length < LONG_ENOUGH) {
    return x === y && (a.dateLabel ?? a.createdAt) === (b.dateLabel ?? b.createdAt)
  }
  // Also catches a shortened copy of the same review
  return long.startsWith(short)
}

/** Removes repeats, keeping the fuller version of each review. */
export function dedupeReviews(reviews: Review[]): Review[] {
  const unique: Review[] = []
  for (const review of reviews) {
    const index = unique.findIndex((existing) => sameReview(existing, review))
    if (index === -1) unique.push(review)
    else if (review.text.length > unique[index].text.length) unique[index] = review
  }
  return unique
}

export const reviewTime = (review: Review) => {
  const time = new Date(review.createdAt).getTime()
  return Number.isNaN(time) ? 0 : time
}
