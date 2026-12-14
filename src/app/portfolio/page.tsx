import type { Metadata } from 'next'
import { sanityFetch } from '@/lib/sanity'
import { CASE_STUDIES_QUERY, INTELLECTUAL_WORK_QUERY, INTELLECTUAL_WORK_CATEGORIES_QUERY, EBOOKS_QUERY } from '@/lib/queries'
import { CaseStudy, IntellectualWork, Ebook } from '@/types'
import { PortfolioPageClient } from './PortfolioPageClient'

export const metadata: Metadata = {
  title: 'Body of Work | Sir Anthony',
  description:
    "Writing, thought leadership, and cultural work by Sir Anthony. Essays, scripts, case studies, and intellectual projects examining culture, leadership, and the ideas that shape how we live.",
  openGraph: {
    title: 'Body of Work | Sir Anthony',
    description:
      "Writing, thought leadership, and cultural work by Sir Anthony. Essays, scripts, case studies, and intellectual projects examining culture, leadership, and the ideas that shape how we live.",
    type: 'website',
  },
}

export const revalidate = 60

const PORTFOLIO_COMBINED_QUERY = `{
  "caseStudies": ${CASE_STUDIES_QUERY},
  "intellectualWork": ${INTELLECTUAL_WORK_QUERY},
  "categories": ${INTELLECTUAL_WORK_CATEGORIES_QUERY},
  "ebooks": ${EBOOKS_QUERY}
}`

export default async function PortfolioPage() {
  // Only 1 combined request to Sanity instead of 4 separate ones
  const data = await sanityFetch<{
    caseStudies: CaseStudy[]
    intellectualWork: IntellectualWork[]
    categories: { category: string; customCategory?: string }[]
    ebooks: Ebook[]
  }>(PORTFOLIO_COMBINED_QUERY)

  const caseStudies = data?.caseStudies || []
  const intellectualWork = data?.intellectualWork || []
  const categories = data?.categories || []
  const ebooks = data?.ebooks || []

  // IMPACT METRICS (hidden for now): re-enable by adding IMPACT_NUMBERS_QUERY to the
  // query above, reading data?.impactNumbers, and rendering <ImpactNumbersSection /> below.
  return (
    <main className="min-h-screen bg-navy">
      <PortfolioPageClient
        caseStudies={caseStudies}
        intellectualWork={intellectualWork}
        ebooks={ebooks}
        categories={categories}
      />
    </main>
  )
}
