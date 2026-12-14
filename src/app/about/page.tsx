import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AnimatedSection, SectionHeader, RippleCircles, GoldLine } from '@/components/ui'
import { sanityFetch, urlFor } from '@/lib/sanity'
import { AUTHOR_QUERY } from '@/lib/queries'
import { Ventures } from '@/components/sections/Ventures'
import type { Author } from '@/types'

export const metadata: Metadata = {
  title: 'About Sir Anthony',
  description:
    'Kenyan conversationalist, cultural thinker and writer. Founder of REALWINNERS DIGITAL. My work sits where culture, identity and leadership meet.',
}

const VALUES = [
  {
    title: 'Observation before instruction',
    body: 'I notice before I conclude. I would rather describe what I am seeing and reason out loud beside you than hand down a lesson from somewhere above you.',
  },
  {
    title: 'The examined perspective',
    body: 'Every idea worth holding has been examined. The most dangerous perspectives are not the obviously wrong ones — they are the ones that feel right, come from trusted sources, and are never tested.',
  },
  {
    title: 'Ordinary people, extraordinary impact',
    body: 'The people who change culture most durably are usually those who were not trying to change the world — they were faithfully changing their corner of it, for a long time.',
  },
  {
    title: 'Both floors at once',
    body: 'The Observatory and the Workshop. Understanding how culture is built and equipping people to build something deliberately better. Diagnosis without prescription is incomplete.',
  },
]

export default async function AboutPage() {
  const author = await sanityFetch<Author>(AUTHOR_QUERY)

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden bg-navy pt-32">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 30% 40%, rgba(201,168,76,0.06) 0%, transparent 70%)' }} />

        <div className="container-site pb-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
            <AnimatedSection>
              <p className="eyebrow mb-5">About</p>
              <GoldLine className="mb-7" />
              <h1
                className="font-display font-semibold text-cream leading-tight mb-6"
                style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}
              >
                The conversations that shape us
                <br />
                <em className="text-gold">rarely announce themselves.</em>
              </h1>
              <p className="font-body text-cream/55 text-xl leading-relaxed max-w-lg">
                Conversations that have range and courage — that start with observation, not instruction. 
                That are not afraid to examine the perspectives behind the perspectives. 
                That are built by ordinary people, not extraordinary experts. 
                That understand both floors of the building — how culture is built, and how to build it deliberately.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={200} className="hidden lg:flex justify-center">
              <RippleCircles />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="section-pad bg-navy/95">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            {/* Author Photo — rendered only when there is one */}
            {author?.image?.asset?.url && (
              <AnimatedSection className="lg:col-span-5">
                <div className="relative">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
                    <Image
                      src={urlFor(author.image).width(1200).auto('format').url()}
                      alt={author.image.alt || author.name || 'Sir Anthony'}
                      fill
                      sizes="(max-width: 1024px) 70vw, 36rem"
                      quality={70}
                      className="object-cover scale-[1.3] origin-center"
                      priority
                    />
                  </div>
                  {/* Floating quote */}
                  <div className="absolute -bottom-8 -right-8 bg-navy p-4 max-w-[220px] rounded-lg shadow-xl border border-gold/20">
                    <p className="font-display italic text-white text-sm leading-relaxed">
                      &ldquo;An idea is an invitation to a certain perspective. What are you inviting people toward?&rdquo;
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            )}

            {/* Bio text */}
            <AnimatedSection
              delay={150}
              className={author?.image?.asset?.url ? 'lg:col-span-7 space-y-7' : 'lg:col-span-9 space-y-7'}
            >
              <div>
                <p className="eyebrow mb-4">How I got here</p>
                <GoldLine className="mb-6" />
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-semibold text-cream mb-6">
                The question that <span className="text-gold">started everything.</span>
              </h2>

              <p className="font-body text-cream/70 text-[0.95rem] leading-relaxed">
                I remember arriving home after my first year at university. The following morning a
                friend and I sat down, and he asked me the question everyone asks: &ldquo;How is campus
                so far?&rdquo; I answered honestly: &ldquo;It&apos;s fine.&rdquo; Then he looked at me with a
                concern that I hadn&apos;t expected and said, &ldquo;No, I mean how is it? I&apos;m worried.
                I don&apos;t want you to go there and be changed and come back a different person, like so
                many others.&rdquo;
              </p>

              <p className="font-body text-cream/70 text-[0.95rem] leading-relaxed">
                That conversation stayed with me. Not because the concern was unusual, but because of
                the assumption underneath it: that campus changes people, and those changes are almost
                always for the worse. What interested me was that people don&apos;t just change, they are
                constantly being shaped by the culture around them, and very few of us ever stop to ask
                who, or what, is doing the shaping.
              </p>

              <p className="font-body text-cream/70 text-[0.95rem] leading-relaxed">
                That realisation is what led me to start having these conversations publicly. To ask
                the questions that most people feel but rarely articulate. And to help individuals,
                organisations, and movements think more clearly about the cultures they are living in,
                the values they are absorbing, and the influence they are already exercising — whether
                they know it or not.
              </p>

              <div className="pt-4 border-t border-gold/10">
                <p className="font-body text-cream/45 text-sm leading-relaxed">
                  I&apos;m Kenyan by birth and formation. I live and work in Nairobi, but the questions I
                  ask have no borders. They land wherever people are paying attention.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* What I believe */}
      <section className="section-pad bg-navy">
        <div className="container-site">
          <SectionHeader
            eyebrow="My convictions"
            title="What I believe"
            subtitle="A few things I keep coming back to, in the work and in my own life."
            className="mb-16"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 100}>
                <div className="card-navy p-7 h-full">
                  <div className="flex items-start gap-4">
                    <span className="font-display text-4xl font-light text-gold/20 leading-none flex-shrink-0 mt-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-cream mb-3">{v.title}</h3>
                      <p className="font-body text-sm text-cream/55 leading-relaxed">{v.body}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-pad bg-navy/95">
        <div className="container-site max-w-3xl">
          <AnimatedSection>
            <p className="eyebrow mb-5">What guides the work</p>
            <GoldLine className="mb-8" />
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-cream mb-8">
              An examined life. <span className="text-gold">A deliberate one.</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="space-y-6 font-body text-cream/65 leading-relaxed">
              <p>
                Most of us are living inside ideas we never chose. We absorbed them — from our
                families, our schools, our timelines — and then we built our lives on top of them
                without ever stopping to ask whether they were true. That is how culture works. It
                does not announce itself. It simply becomes normal.
              </p>
              <p>
                I do not think that is good enough. Not for individuals, not for organisations, and
                not for the generation coming up behind us. The things we treat as normal are shaping
                us every day, and most of them were never examined.
              </p>
              <p>
                My work is built on a simple conviction: culture shapes identity, identity shapes
                leadership, and leadership shapes society. So if you want to change what a place
                becomes, you have to start with what it has accepted as normal.
              </p>
              <p>
                That is the work. <em className="text-gold not-italic">Not to hand people new opinions, but to help them see clearly
                enough to choose their own.</em> To move from inheriting culture to building it — on
                purpose.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200} className="mt-12 pt-10 border-t border-gold/10">
            <p className="font-display italic text-2xl text-gold/80 leading-relaxed">
              &ldquo;We make our choices, and then our choices make us.&rdquo;
            </p>
            <p className="font-body text-sm text-cream/30 mt-3 tracking-widest uppercase">
              — Sir Anthony
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* The Work (single page, continuous scroll) */}
      <section id="work" className="section-pad bg-navy scroll-mt-24">
        <div className="container-site max-w-3xl">
          <AnimatedSection direction="in">
            <p className="eyebrow mb-5">The work</p>
            <GoldLine className="mb-8" />
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-cream mb-8">
              The work, <span className="text-gold">up close.</span>
            </h2>
            <div className="space-y-6 font-body text-cream/65 leading-relaxed">
              <p>
                I think with organisations, institutions, and communities about culture, leadership,
                identity, and the habits a place has learned to call normal. Sometimes that is a room
                that needs a conversation it has been putting off. Sometimes it is a team that needs
                a clearer way of seeing itself.
              </p>
              <p>
                The shape of the work depends on the room. A keynote or public conversation, a
                training programme, or a longer advisory engagement when the question goes deeper
                than a single session. If you have a room in mind, the best place to start is a
                message.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-body text-sm text-gold hover:text-gold-light transition-colors mt-10 border-b border-gold/30 hover:border-gold/70 pb-0.5"
            >
              Start the conversation <ArrowRight size={13} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Ventures
        id="ventures"
        eyebrow="Also"
        title="Something I built."
        subtitle="Alongside the cultural work, I founded a studio that builds the conversations brands have online."
      />
    </>
  )
}
