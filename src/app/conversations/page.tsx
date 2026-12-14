import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { AnimatedSection, SectionHeader } from '@/components/ui'
import { sanityFetch, urlFor } from '@/lib/sanity'
import { ALL_POSTS_QUERY, FAQ_QUERY, VIDEO_CONVERSATIONS_QUERY } from '@/lib/queries'
import { formatDate, CATEGORY_LABELS } from '@/lib/utils'
import { FaqAccordion } from '@/components/sections/FaqAccordion'
import { VideoConversations } from '@/components/sections/VideoConversations'
import { PostsExplorer, type PostCardData } from '@/components/sections/PostsExplorer'
import { BlogSidebar, type SidebarSection } from '@/components/sections/BlogSidebar'
import type { Post, FAQ, VideoConversation } from '@/types'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://siranthony.online'

export const metadata: Metadata = {
  title: 'Conversations',
  description:
    'Talks, essays, and the questions I keep coming back to — on culture, identity, leadership, and the things we call normal without checking.',
  alternates: {
    canonical: `${SITE_URL}/conversations`,
    types: { 'application/rss+xml': `${SITE_URL}/conversations/rss.xml` },
  },
}

const CATEGORY_ORDER = [
  'culture',
  'individual',
  'leadership',
  'education',
  'ideas',
  'family',
  'political',
]

// Server-side so the Sanity image builder never enters the client bundle.
function toCardData(post: Post): PostCardData {
  return {
    id: post._id,
    title: post.title,
    slug: post.slug.current,
    excerpt: post.excerpt || '',
    category: post.category,
    dateLabel: formatDate(post.publishedAt),
    readingTime: post.estimatedReadingTime,
    imageUrl: post.mainImage?.asset?.url
      ? urlFor(post.mainImage).width(1200).auto('format').url()
      : undefined,
    blurUrl: post.mainImage?.asset?.url
      ? urlFor(post.mainImage).width(20).auto('format').url()
      : undefined,
    authorName: post.author?.name,
    featured: post.featured,
  }
}

export default async function ConversationsPage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const CONVERSATIONS_COMBINED_QUERY = `{
    "posts": ${ALL_POSTS_QUERY},
    "faqs": ${FAQ_QUERY},
    "videos": ${VIDEO_CONVERSATIONS_QUERY}
  }`

  const data = await sanityFetch<{
    posts: Post[]
    faqs: FAQ[]
    videos: VideoConversation[]
  }>(CONVERSATIONS_COMBINED_QUERY)

  const posts = data?.posts || []
  const faqs = data?.faqs || []
  const videos = data?.videos || []

  const requested = searchParams.category
  const active = requested && CATEGORY_ORDER.includes(requested) ? requested : 'all'

  const filteredPosts = active === 'all' ? posts : posts.filter(p => p.category === active)
  const filteredVideos = active === 'all' ? videos : videos.filter(v => v.category === active)
  const filteredFaqs = active === 'all' ? faqs : faqs.filter(f => f.category === active)

  // Sections, with counts. Empty ones are left out rather than shown at zero.
  const sections: SidebarSection[] = CATEGORY_ORDER.map(key => ({
    key,
    label: CATEGORY_LABELS[key] || key,
    count: posts.filter(p => p.category === key).length,
  })).filter(s => s.count > 0)

  const topRecent = posts.slice(0, 4).map(p => ({
    id: p._id,
    title: p.title,
    slug: p.slug.current,
    dateLabel: formatDate(p.publishedAt),
  }))

  const postCards = filteredPosts.map(toCardData)

  const totalCount = posts.length + videos.length
  const scopeCount = filteredPosts.length + filteredVideos.length
  const sectionLabel = active === 'all' ? 'Conversations' : (CATEGORY_LABELS[active] || active)
  const sectionDescription =
    active === 'all'
      ? 'Essays and reflections from the frontlines of culture, identity and leadership. Read slowly. Sit with them.'
      : `Essays and reflections filed under ${sectionLabel.toLowerCase()}.`

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="pt-32 pb-16 bg-navy border-b border-gold/10">
        <div className="container-site">
          <AnimatedSection>
            <p className="eyebrow mb-5">Conversations</p>
            <div className="w-8 h-px bg-gradient-to-r from-gold to-transparent mb-7" />
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <h1
                  className="font-display font-semibold text-cream leading-tight mb-4"
                  style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
                >
                  The <em className="text-gold">Conversation.</em>
                </h1>
                <p className="font-body text-cream/55 text-lg max-w-xl leading-relaxed">
                  Talks, essays, and the questions I keep coming back to — on culture,
                  identity, leadership, and the things we call normal without checking.
                </p>
              </div>
              <p className="font-body text-xs text-cream/25 uppercase tracking-widest md:text-right flex-shrink-0">
                {totalCount} {totalCount === 1 ? 'entry' : 'entries'}
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Body: posts + sidebar ────────────────────────────────── */}
      <section id="posts" className="section-pad bg-navy/95 scroll-mt-24">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">

            {/* Main column */}
            <div className="lg:col-span-8 xl:col-span-9">
              <AnimatedSection>
                <div className="mb-10 flex items-end justify-between gap-6">
                  <div>
                    <p className="eyebrow mb-3">{sectionLabel}</p>
                    <h2 className="font-display text-2xl md:text-3xl font-semibold text-cream leading-tight">
                      {active === 'all' ? (
                        <>All <em className="text-gold">conversations.</em></>
                      ) : (
                        <>{sectionLabel}<span className="text-gold">.</span></>
                      )}
                    </h2>
                    <p className="font-body text-sm text-cream/45 mt-3 max-w-xl leading-relaxed">
                      {sectionDescription}
                    </p>
                  </div>
                  <p className="hidden sm:block font-body text-xs text-cream/25 uppercase tracking-widest flex-shrink-0">
                    {scopeCount} {scopeCount === 1 ? 'entry' : 'entries'}
                  </p>
                </div>
              </AnimatedSection>

              <PostsExplorer posts={postCards} perPage={6} resetKey={active} />

              {/* Video conversations sit under the same section filter */}
              {filteredVideos.length > 0 && (
                <div className="mt-20">
                  <VideoConversations videos={filteredVideos} />
                </div>
              )}

              {/* FAQs for this section (hidden entirely when a section has none) */}
              {filteredFaqs.length > 0 && (
                <div className="mt-20 border-t border-gold/10 pt-16">
                  <SectionHeader
                    eyebrow={active === 'all' ? 'Questions I get asked' : `Questions on ${sectionLabel.toLowerCase()}`}
                    title={<>A few things worth <em className="text-gold">clearing up.</em></>}
                    subtitle="The questions that come up most often, answered plainly."
                    className="mb-10"
                  />
                  <FaqAccordion faqs={filteredFaqs} />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 xl:col-span-3">
              <BlogSidebar
                sections={sections}
                active={active}
                totalCount={posts.length}
                recent={topRecent}
              />
            </aside>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy border-t border-gold/10">
        <div className="container-site text-center">
          <AnimatedSection>
            <p className="font-display italic text-2xl text-cream/50 mb-6">
              Want to be part of the conversation?
            </p>
            <Link href="/contact" className="btn-gold">
              Start a Conversation <ChevronRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
