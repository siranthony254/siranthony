export interface SanityImage {
  asset: { _id: string; url: string }
  alt?: string
  hotspot?: { x: number; y: number }
}

export interface SanitySlug { current: string }

export interface PortableTextBlock {
  _type: 'block'
  _key: string
  style?: string
  children: { _type: string; _key: string; text: string; marks?: string[] }[]
  markDefs?: { _key: string; _type: string; href?: string }[]
}

export type PortableText = (PortableTextBlock | { _type: string; _key: string; [key: string]: unknown })[]

// ─── Post ────────────────────────────────────────────────────────
export interface Post {
  _id: string
  title: string
  slug: SanitySlug
  excerpt: string
  mainImage?: SanityImage
  body?: PortableText
  publishedAt: string
  category: PostCategory
  author?: Author
  featured?: boolean
  estimatedReadingTime?: number
  seo?: SEO
}

export type PostCategory =
  | 'culture'
  | 'individual'
  | 'leadership'
  | 'education'
  | 'ideas'
  | 'family'
  | 'political'

// ─── Author ──────────────────────────────────────────────────────
export interface Author {
  _id: string
  name: string
  slug: SanitySlug
  bio?: string
  image?: SanityImage
  role?: string
}

// ─── Speaking Topic ───────────────────────────────────────────────
export interface SpeakingTopic {
  _id: string
  title: string
  description: string
  icon?: string
  keyPoints?: string[]
  duration?: string
  audience?: string
  format?: 'keynote' | 'workshop' | 'panel' | 'facilitation'
  order?: number
}

// ─── Testimonial ─────────────────────────────────────────────────
export interface Testimonial {
  _id: string
  quote: string
  author: string
  role: string
  organization?: string
  image?: SanityImage
  category?: 'speaking' | 'brand' | 'general'
  order?: number
}

// ─── Site Settings ────────────────────────────────────────────────
export interface SiteSettings {
  siteTitle: string
  tagline: string
  description: string
  socialLinks?: {
    twitter?: string
    linkedin?: string
    tiktok?: string
    youtube?: string
    instagram?: string
    facebook?: string
  }
  contactEmail?: string
  contactPhone?: string
  ogImage?: SanityImage
  homepageHeroImage?: SanityImage
  announcementBanner?: {
    text: string
    link?: string
    active: boolean
  }
}

// ─── SEO ─────────────────────────────────────────────────────────
export interface SEO {
  metaTitle?: string
  metaDescription?: string
  ogImage?: SanityImage
}

// ─── Gallery ─────────────────────────────────────────────────────
export interface GalleryImage {
  image: SanityImage
  caption?: string
  alt?: string
  category?: 'speaking' | 'events' | 'behind-the-scenes' | 'portrait' | 'culture'
  order?: number
}

export interface GalleryCollection {
  _id: string
  title: string
  slug: SanitySlug
  description?: string
  images: GalleryImage[]
  heroImage?: SanityImage
  heroTitle?: string
  heroSubtitle?: string
}

// Backward-compatible alias used by some components
export type Gallery = GalleryCollection

// ─── Case Study (Body of Work) ───────────────────────────────────
export interface CaseStudyResource {
  title?: string
  description?: string
  url?: string
  type?: 'link' | 'video' | 'article' | 'document'
}

export interface CaseStudy {
  _id: string
  title: string
  slug: SanitySlug
  client?: string
  heroImage?: SanityImage
  challenge?: PortableText
  culturalThinking?: PortableText
  execution?: PortableText
  outcome?: PortableText
  additionalResources?: CaseStudyResource[]
  projectUrl?: string
  documentUpload?: { asset: { _id: string; url: string } }
  featured?: boolean
  order?: number
}

// ─── Intellectual Work ────────────────────────────────────────────
export interface IntellectualWork {
  _id: string
  title: string
  slug: SanitySlug
  category: 'essay' | 'script' | 'poetry' | 'book' | 'other'
  customCategory?: string
  description?: string
  content?: PortableText
  publishedDate?: string
  externalUrl?: string
  document?: { asset: { _id: string; url: string } }
  thumbnail?: SanityImage
  featured?: boolean
  order?: number
  tags?: string[]
}

// ─── FAQ ─────────────────────────────────────────────────────────
export interface FAQ {
  _id: string
  question: string
  answer: string
  category?: string
  order?: number
}

// Backward-compatible alias
export type Faq = FAQ

// ─── Impact Numbers ───────────────────────────────────────────────
export interface ImpactStat {
  label: string
  value: number
}

export interface ImpactNumbers {
  speaking?: {
    speakingEngagements?: number
    eventsFacilitated?: number
    campusesEngaged?: number
    workshopsFacilitated?: number
    conversationsDone?: number
  }
  impactMovements?: ImpactStat[]
}

// ─── Video Conversations ─────────────────────────────────────────
export interface VideoConversation {
  _id: string
  title: string
  embedLink: string
  description?: string
  category?: PostCategory
  recordedAt?: string
  publishedAt?: string
  featured?: boolean
  order?: number
}

// ─── Ebooks ──────────────────────────────────────────────────────
export interface Ebook {
  _id: string
  title: string
  slug: SanitySlug
  subtitle?: string
  description?: string
  coverImage?: SanityImage
  priceKes: number
  forSale: boolean
  pageCount?: number
  publishedDate?: string
  contents?: string[]
  preview?: PortableText
  featured?: boolean
  order?: number
}
