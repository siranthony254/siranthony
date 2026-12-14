import type { Metadata } from 'next'
import { AnimatedSection } from '@/components/ui'
import Link from 'next/link'
import { Phone, Mail, MapPin, MonitorSmartphone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Sir Anthony for speaking engagements, cultural training, cultural advisory, or to bring the conversation to your context.',
}

const CONTACT_EMAIL = 'officialsiranthony@gmail.com'

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: 'Speaking, training & bookings',
    value: '+254 741 518 589',
    href: 'tel:+254741518589',
  },
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: MonitorSmartphone,
    label: 'Websites & digital projects',
    value: 'REALWINNERS DIGITAL →',
    href: 'https://realwinners.co.ke/contact',
    external: true,
  },
  {
    icon: MapPin,
    label: 'Based in',
    value: 'Nairobi, Kenya',
    href: null,
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Header — quiet on purpose. Nobody needs a billboard to say hello. */}
      <section className="pt-32 pb-12 bg-navy">
        <div className="container-site">
          <AnimatedSection direction="in">
            <div className="max-w-2xl">
              <h1 className="font-display font-semibold text-cream text-3xl md:text-4xl mb-4 leading-tight">
                Start the <em className="text-gold">conversation.</em>
              </h1>
              <p className="font-body text-cream/60 leading-relaxed">
                A talk, a training programme, something ongoing, or you are not yet sure
                what you need — all of it starts the same way. Tell me where you are.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact grid */}
      <section className="section-pad bg-navy/95">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Left — contact info */}
            <AnimatedSection className="lg:col-span-2 space-y-8">
              <div>
                <p className="eyebrow mb-4">Reach Out Directly</p>
                <div className="w-6 h-px bg-gradient-to-r from-gold to-transparent mb-6" />
              </div>

              <div className="space-y-5">
                {CONTACT_ITEMS.map(item => {
                  const Icon = item.icon
                  const content = (
                    <div className="card-navy p-5 flex items-start gap-4 group">
                      <div className="w-9 h-9 rounded-lg border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:border-gold/40 transition-colors">
                        <Icon size={15} className="text-gold/60 group-hover:text-gold transition-colors" />
                      </div>
                      <div>
                        <p className="font-body text-xs text-cream/35 uppercase tracking-wider mb-0.5">
                          {item.label}
                        </p>
                        <p className="font-display text-lg text-cream group-hover:text-gold transition-colors">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  )

                  if (!item.href) return <div key={item.label}>{content}</div>

                  return item.external ? (
                    <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                      {content}
                    </a>
                  ) : (
                    <a key={item.label} href={item.href}>{content}</a>
                  )
                })}
              </div>

              {/* Signature question */}
              <div className="card-navy p-6 mt-6">
                <div className="w-5 h-px bg-gradient-to-r from-gold to-transparent mb-4" />
                <p className="font-display italic text-gold/80 text-base leading-relaxed mb-3">
                  &ldquo;Who made you normal? That&apos;s the question. That&apos;s the work.&rdquo;
                </p>
                <p className="font-body text-xs text-cream/30 uppercase tracking-widest">
                  — Sir Anthony
                </p>
              </div>

              <div className="font-body text-sm text-cream/45 leading-relaxed">
                <p className="mb-2">For a website or digital project, the studio handles it directly:</p>
                <a
                  href="https://realwinners.co.ke/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:text-gold-light transition-colors border-b border-gold/30 hover:border-gold/70 pb-0.5"
                >
                  REALWINNERS DIGITAL →
                </a>
              </div>
            </AnimatedSection>

            {/* Right — form */}
            <AnimatedSection delay={150} className="lg:col-span-3">
              <div className="card-navy p-8 md:p-10">
                <p className="eyebrow mb-2">Send a Message</p>
                <div className="w-6 h-px bg-gradient-to-r from-gold to-transparent mb-8" />
                <ContactFormLoader />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  )
}

function ContactFormLoader() {
  // Lazy import to keep the page as a server component
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { ContactForm } = require('@/components/sections/ContactForm')
  return <ContactForm />
}
