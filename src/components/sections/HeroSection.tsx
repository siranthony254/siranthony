'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { RippleCircles } from '@/components/ui'
import { urlFor } from '@/lib/sanity'
import type { SiteSettings } from '@/types'

const fadeUp = (delay = 0) => ({
  initial:  { opacity: 0, y: 28 },
  animate:  { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
})

export function HeroSection({ siteSettings }: { siteSettings?: SiteSettings | null }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 65% 45%, rgba(201,168,76,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,168,76,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="container-site relative z-10 py-32 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen">

          {/* Left — Text */}
          <div className="space-y-8 lg:py-32">
            <motion.div {...fadeUp(0.1)}>
              <span className="eyebrow">Conversationalist · Cultural Thinker · Writer · Kenya</span>
            </motion.div>

            <motion.div {...fadeUp(0.25)} className="space-y-3">
              <h1 className="font-display font-semibold text-cream leading-[1.0]"  
              
                  style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
                Who made
                <br />
                <em className="text-gold not-italic">you normal?</em>
              </h1>
            </motion.div>

            {/* Mobile-only hero image — shown between h1 and body text */}
            {siteSettings?.homepageHeroImage?.asset?.url && (
              <motion.div
                {...fadeUp(0.35)}
                className="lg:hidden relative w-full overflow-hidden rounded-2xl shadow-2xl"
                style={{ maxHeight: '55vw' }}
              >
                <div className="relative w-full" style={{ paddingBottom: '85%' }}>
                  <Image
                    src={urlFor(siteSettings.homepageHeroImage).width(900).auto('format').url()}
                    alt={siteSettings.homepageHeroImage.alt || 'Sir Anthony'}
                    fill
                    priority
                    sizes="(max-width: 1024px) 95vw, 0px"
                    quality={75}
                    className="object-cover object-top"
                  />
                  {/* Gold gradient overlay — bottom fade */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-navy/70 via-transparent to-transparent pointer-events-none" />
                  {/* Subtle gold border glow */}
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-gold/20 pointer-events-none" />
                </div>
              </motion.div>
            )}

            <motion.div {...fadeUp(0.4)}>
              <div className="w-12 h-px bg-gradient-to-r from-gold to-transparent mb-6" />
              <p className="font-body text-cream/60 text-lg md:text-xl leading-relaxed max-w-lg">
                Most of us never asked. Almost nothing about the way we live was our
                original idea — someone gave it to us.  
                <em className="text-gold"> I help{' '}
              <span className="underline decoration-gold/40 underline-offset-4">
                people, organizations, and movements
              </span>{' '}
              understand culture, shape meaningful conversations, and build influence responsibly.</em>

              </p>
            </motion.div>

            <motion.div {...fadeUp(0.55)} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <Link href="/contact" className="btn-gold">
                Start a conversation
              </Link>
              <Link href="/conversations" className="btn-ghost">
                Read the conversations
              </Link>
            </motion.div>

            <motion.div {...fadeUp(0.7)}>
              <p className="font-body text-xs text-cream/35 uppercase tracking-widest">
                Founder,{' '}
                <a
                  href="https://realwinners.co.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold/60 hover:text-gold transition-colors"
                >
                  REALWINNERS DIGITAL
                </a>
              </p>
            </motion.div>
          </div>

          {/* Right — Animated concentric circles with hero photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex items-center justify-center relative"
          >
            <RippleCircles />
            {siteSettings?.homepageHeroImage?.asset?.url && (
              <div className="absolute z-10 w-[320px] h-[400px] xl:w-[340px] xl:h-[420px] rounded-2xl overflow-hidden shadow-2xl shadow-black/40 rotate-[4deg] translate-x-[20px] translate-y-[20px]">
                <Image
                  src={urlFor(siteSettings.homepageHeroImage).width(700).auto('format').url()}
                  alt={siteSettings.homepageHeroImage.alt || 'Sir Anthony'}
                  fill
                  priority
                  sizes="340px"
                  quality={75}
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-xs text-cream/30 uppercase tracking-widest">Scroll</span>
        <ArrowDown size={16} className="text-gold/40 animate-bounce" />
      </motion.div>
    </section>
  )
}
