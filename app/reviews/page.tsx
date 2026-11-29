'use client'

import { useState, useEffect, useMemo } from 'react'
import { Star } from 'lucide-react'
import PageHero from '@/components/sections/PageHero'
import { JUSTDIAL_URL, justdialReviews } from '@/lib/data/justdialReviews'
import { testimonials as staticTestimonials } from '@/lib/data/testimonials'
import { dedupeReviews, reviewTime, type Review } from '@/lib/reviews'

const PAGE_SIZE = 12

// Rendered in the initial HTML so search engines see reviews without calling the API
const siteReviews: Review[] = staticTestimonials.map((t) => ({
  id: String(t.id),
  name: t.name,
  rating: 5,
  text: t.quote,
  createdAt: t.date,
}))

const importedReviews: Review[] = justdialReviews.map((r, index) => ({
  id: `justdial-${index}`,
  name: r.name,
  rating: r.rating,
  text: r.text,
  createdAt: r.date,
  dateLabel: r.date,
  source: 'justdial',
}))

export default function ReviewsPage() {
  const [submitted, setSubmitted] = useState<Review[]>(siteReviews)
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState('recent')
  const [showForm, setShowForm] = useState(false)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    fetchReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/testimonials', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch reviews')
      }

      const data = await response.json()
      const testimonials = data.data || []

      // ONLY APPROVED REVIEWS (plus old reviews without status)
      setSubmitted(
        testimonials
          .filter((t: any) => t.status === 'APPROVED' || !t.status)
          .map((t: any) => ({
            id: String(t.id),
            name: t.name,
            rating: t.rating || 5,
            text: t.quote || t.text || '',
            createdAt: t.createdAt,
          }))
      )
    } catch (error) {
      console.error('Error fetching reviews:', error)
    }
  }

  const reviews = useMemo(() => {
    const matching = dedupeReviews([...submitted, ...importedReviews]).filter(
      (r) => !selectedRating || r.rating === selectedRating
    )
    return matching.sort((a, b) =>
      sortBy === 'highest' ? (b.rating ?? 0) - (a.rating ?? 0) : reviewTime(b) - reviewTime(a)
    )
  }, [submitted, selectedRating, sortBy])

  return (
    <>
      <PageHero title="Customer Reviews" subtitle="See what our clients say about our investigation services" current="Reviews" />

      <section className="py-20 px-4">
        <div className="mx-auto max-w-4xl">
          {/* Filters and Sort */}
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div>
                <label className="mb-2 block text-sm font-semibold text-brand-gold">
                  Filter by Rating:
                </label>
                <select
                  value={selectedRating || ''}
                  onChange={(e) => setSelectedRating(e.target.value ? parseInt(e.target.value) : null)}
                  className="rounded-md border border-brand-border bg-brand-navy px-4 py-2 text-brand-white transition focus:border-brand-gold focus:outline-none"
                >
                  <option value="">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-brand-gold">
                  Sort by:
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-md border border-brand-border bg-brand-navy px-4 py-2 text-brand-white transition focus:border-brand-gold focus:outline-none"
                >
                  <option value="recent">Most Recent</option>
                  <option value="highest">Highest Rated</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center justify-center rounded-sm border border-brand-gold bg-brand-gold px-6 py-2 text-sm font-semibold text-brand-black transition duration-300 hover:border-brand-gold-hover hover:bg-brand-gold-hover"
            >
              {showForm ? 'Hide Form' : 'Write a Review'}
            </button>
          </div>

          {/* Review Form */}
          {showForm && <ReviewForm onSubmit={() => setShowForm(false)} onSuccess={fetchReviews} />}

          {/* Reviews List */}
          {reviews.length === 0 ? (
            <div className="py-12 text-center text-brand-muted">No reviews found. Be the first to review!</div>
          ) : (
            <div className="space-y-6">
              {reviews.slice(0, visibleCount).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {visibleCount < reviews.length ? (
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className="inline-flex items-center justify-center rounded-sm border border-brand-gold bg-brand-gold px-8 py-3 text-sm font-semibold text-brand-black transition duration-300 hover:border-brand-gold-hover hover:bg-brand-gold-hover"
              >
                Load More Reviews
              </button>
            ) : null}
            <a
              href={JUSTDIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm border border-brand-gold bg-transparent px-8 py-3 text-sm font-semibold text-brand-gold transition duration-300 hover:bg-brand-gold hover:text-brand-black"
            >
              Read Our Reviews on Justdial →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

function ReviewCard({ review }: { review: Review }) {
  const date =
    review.dateLabel ??
    new Date(review.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })

  return (
    <div className="rounded-lg border border-brand-border bg-brand-navy p-6">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-brand-white">{review.name}</h3>
          <p className="text-sm text-brand-muted">
            {date}
            {review.source === 'justdial' ? (
              <>
                {' · '}
                <a
                  href={JUSTDIAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-brand-gold"
                >
                  via Justdial
                </a>
              </>
            ) : null}
          </p>
        </div>
        {review.rating !== null ? (
          <div className="flex items-center gap-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-5 w-5 ${
                  star <= Math.round(review.rating ?? 0)
                    ? 'fill-brand-gold text-brand-gold'
                    : 'text-brand-border'
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>
      <p className="whitespace-pre-line leading-relaxed text-brand-white">{review.text}</p>
    </div>
  )
}

function ReviewForm({
  onSubmit,
  onSuccess,
}: {
  onSubmit: () => void
  onSuccess: () => void
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    text: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          rating: formData.rating,
          text: formData.text,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit review')
      }

      setMessage('Review submitted! Thank you for your feedback.')
      setFormData({ name: '', email: '', rating: 5, text: '' })
      setTimeout(() => {
        onSuccess()
        onSubmit()
      }, 1500)
    } catch (error) {
      console.error('Error submitting review:', error)
      setMessage('Error submitting review. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mb-12 rounded-lg border border-brand-border bg-brand-navy p-8">
      <h2 className="mb-6 text-2xl font-bold text-brand-white">Share Your Experience</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-brand-gold">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-md border border-brand-border bg-brand-black px-4 py-2 text-brand-white placeholder-brand-muted transition focus:border-brand-gold focus:outline-none"
              placeholder="Your name"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-brand-gold">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-md border border-brand-border bg-brand-black px-4 py-2 text-brand-white placeholder-brand-muted transition focus:border-brand-gold focus:outline-none"
              placeholder="your@email.com"
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-brand-gold">Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setFormData({ ...formData, rating: star })}
                className="transition hover:scale-110"
              >
                <Star
                  className={`h-8 w-8 ${
                    star <= formData.rating
                      ? 'fill-brand-gold text-brand-gold'
                      : 'text-brand-border'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-brand-gold">Your Review</label>
          <textarea
            value={formData.text}
            onChange={(e) => setFormData({ ...formData, text: e.target.value })}
            className="w-full rounded-md border border-brand-border bg-brand-black px-4 py-2 text-brand-white placeholder-brand-muted transition focus:border-brand-gold focus:outline-none"
            placeholder="Share your experience with our services..."
            rows={5}
            required
          />
        </div>

        {message && (
          <div
            className={`rounded-md p-3 text-sm ${
              message.includes('success') || message.includes('submitted')
                ? 'bg-green-900/30 text-green-400'
                : 'bg-red-900/30 text-red-400'
            }`}
          >
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md border border-brand-gold bg-brand-gold px-4 py-2 font-semibold text-brand-black transition hover:bg-brand-gold-hover disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  )
}
