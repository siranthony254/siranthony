import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { schemaTypes } from './sanity/schemas'
import { deleteWithRevalidation } from './sanity/plugins/deleteWithRevalidation'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!
const dataset   = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export default defineConfig({
  name: 'sir-anthony',
  title: 'Sir Anthony — CMS',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // ── Site Config (singletons) ───────────────────────────
            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
                  .title('Site Settings')
              ),
            S.listItem()
              .title('Impact Numbers')
              .id('impactNumbers')
              .child(
                S.document()
                  .schemaType('impactNumbers')
                  .documentId('impactNumbers')
                  .title('Impact Numbers')
              ),
            S.listItem()
              .title('Gallery / Photo Collections')
              .id('gallery')
              .child(
                S.document()
                  .schemaType('gallery')
                  .documentId('gallery')
                  .title('Gallery / Photo Collections')
              ),

            S.divider(),

            // ── Conversations / Blog ───────────────────────────────
            S.listItem()
              .title('Conversations')
              .child(
                S.list()
                  .title('Conversations')
                  .items([
                    S.documentTypeListItem('post').title('Posts / Articles'),
                    S.documentTypeListItem('videoConversation').title('Video Conversations'),
                    S.documentTypeListItem('author').title('Authors'),
                  ])
              ),

            // ── Body of Work ───────────────────────────────────────
            S.listItem()
              .title('Body of Work')
              .child(
                S.list()
                  .title('Body of Work')
                  .items([
                    S.documentTypeListItem('caseStudy').title('Case Studies'),
                    S.documentTypeListItem('intellectualWork').title('Intellectual Work'),
                    S.documentTypeListItem('ebook').title('Ebooks (for sale)'),
                    S.documentTypeListItem('purchase')
                      .title('Purchases')
                      .child(
                        S.documentTypeList('purchase')
                          .title('Purchases')
                          .defaultOrdering([{ field: 'createdAt', direction: 'desc' }])
                      ),
                  ])
              ),

            // ── Speaking & Training ────────────────────────────────
            S.listItem()
              .title('Speaking & Training')
              .child(
                S.list()
                  .title('Speaking & Training')
                  .items([
                    S.documentTypeListItem('speakingTopic').title('Topics'),
                    S.documentTypeListItem('testimonial').title('Testimonials'),
                  ])
              ),

            S.divider(),

            // ── FAQ ───────────────────────────────────────────────
            S.documentTypeListItem('faq').title('FAQs'),
          ]),
    }),
    visionTool(),
    // Adds "Delete & Remove from Site" to the document publish menu so
    // deletions in Studio trigger on-demand revalidation automatically.
    deleteWithRevalidation(),
  ],
  schema: {
    types: schemaTypes,
  },
})
