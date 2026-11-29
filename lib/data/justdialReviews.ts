export const JUSTDIAL_URL =
  'https://www.justdial.com/Pondicherry/PY-Investigation-Agency-Opposite-To-Police-Station-Mudaliarpet/0413PX413-X413-240909161629-L2I5_BZDET'

export type JustdialReview = {
  name: string
  /** Exactly as shown on Justdial */
  date: string
  /** null when Justdial shows no star rating */
  rating: number | null
  /** Exactly as written on Justdial */
  text: string
}

// Copy genuine reviews from the Justdial listing word for word. Never invent or edit entries.
export const justdialReviews: JustdialReview[] = []
