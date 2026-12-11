import * as m from 'motion/react-m'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { AnimatePresence } from 'motion/react'
import { FileText, BookOpen, Link2, Image as ImageIcon, ZoomIn, X } from 'lucide-react'
import { acceptedPublications, underReviewPublications } from '../data/publications'
import type { Publication, PubLink } from '../data/publications'
import { Letter3DSwap } from './Letter3DSwap'
import { GithubIcon } from './icons'
import { useLocale } from '../hooks/useLocale'
import { imageSource } from '../data/imageSources'

/**
 * Publications Section：
 * 左侧自然排布的 3 层信息结构（标题 → 不拆名作者行 → Venue 徽章 + 链接操作），
 * 右侧带统一细边框与白底留白的定宽缩略图窗（点击可放大查看高清系统图）。
 */

function IconFor({ kind }: { kind: PubLink['kind'] }) {
  switch (kind) {
    case 'doi':
      return <Link2 size={13} />
    case 'journal':
    case 'paper':
      return <FileText size={13} />
    case 'arxiv':
      return <BookOpen size={13} />
    case 'project':
      return <GithubIcon size={13} />
    default:
      return <Link2 size={13} />
  }
}

function thumbnailSrc(pub: Publication): string {
  return pub.thumbnail ?? `/pubs/${pub.id}.png`
}

/**
 * Keep each author's first and last name together on the same line while
 * preserving break opportunities at commas and "and".
 */
function formatAuthorsHtml(html: string): string {
  return html
    .split(/(,\s*|\s+and\s+)/)
    .map((segment, index) => {
      if (index % 2 === 1) return segment
      return segment.replace(/ (?![^<]*>)/g, '\u00a0')
    })
    .join('')
}

function PubThumb({
  pub,
  onPreview,
}: {
  pub: Publication
  onPreview: (pub: Publication) => void
}) {
  const [broken, setBroken] = useState(false)
  const src = thumbnailSrc(pub)

  if (broken) {
    return (
      <div className="pub-thumb-frame aspect-video w-full overflow-hidden rounded-lg bg-white flex items-center justify-center text-fg-tertiary">
        <ImageIcon size={20} />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onPreview(pub)}
      aria-label={pub.title}
      className="pub-thumb-frame group/thumb relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-lg bg-white p-1.5 text-left"
    >
      <img
        {...imageSource(src)}
        sizes="(max-width: 700px) 7.25rem, 200px"
        alt={pub.title}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-contain transition-transform duration-300 ease-out group-hover/thumb:scale-[1.03]"
        onError={() => setBroken(true)}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity duration-200 group-hover/thumb:opacity-100 max-[700px]:hidden"
      >
        <ZoomIn size={11} />
      </span>
    </button>
  )
}

function PubTitle({ pub }: { pub: Publication }) {
  const logo = pub.titleLogo
  const canReplace = logo && pub.title.startsWith(logo.replaces)
  const remainingTitle = canReplace
    ? pub.title.slice(logo.replaces.length)
    : pub.title
  const tightLogo = remainingTitle.startsWith(':')

  return (
    <h3 className="m-0 mb-1.5 [text-wrap:normal] text-[0.98rem] font-semibold leading-[1.45] text-fg-strong max-[700px]:col-span-2 max-[700px]:mb-0">
      {canReplace && (
        <img
          src={logo.src}
          alt={logo.alt}
          decoding="async"
          className={`publication-title-logo${tightLogo ? ' publication-title-logo--tight' : ''}`}
          style={{
            height: `${logo.heightEm ?? 1.04}em`,
            verticalAlign: `${logo.baselineEm ?? -0.14}em`,
          }}
        />
      )}
      {remainingTitle}
    </h3>
  )
}

function PubFigureLightbox({
  pub,
  onClose,
}: {
  pub: Publication | null
  onClose: () => void
}) {
  const { t } = useTranslation()
  const { L } = useLocale()

  useEffect(() => {
    if (!pub) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [pub, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {pub && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={pub.title}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}
            aria-label={t('life.close')}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white transition-colors hover:border-white/60 hover:bg-white/15"
          >
            <X size={18} />
          </button>
          <m.figure
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="m-0 flex max-h-[88vh] max-w-[min(980px,92vw)] flex-col items-center gap-3"
          >
            <div className="overflow-hidden rounded-xl bg-white p-3 shadow-2xl">
              <img
                src={thumbnailSrc(pub)}
                alt={pub.title}
                decoding="async"
                className="block max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>
            <figcaption className="max-w-[68ch] text-center">
              <span className="block text-sm font-medium text-white/95">
                {pub.title}
              </span>
              <span className="mt-0.5 block text-xs text-white/65">
                {typeof pub.venue === 'string' ? pub.venue : L(pub.venue)}
              </span>
            </figcaption>
          </m.figure>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function PublicationList({
  items,
  onPreview,
}: {
  items: Publication[]
  onPreview: (pub: Publication) => void
}) {
  const { t } = useTranslation()
  const { L } = useLocale()

  return (
    <div className="flex flex-col">
      {items.map((pub) => {
        const venueLabel = typeof pub.venue === 'string' ? pub.venue : L(pub.venue)
        const isAccepted = pub.status === 'accepted'

        return (
          <article
            key={pub.id}
            className="pub-item grid grid-cols-[minmax(0,1fr)_12.5rem] items-start gap-x-6 py-6 first:pt-0 last:pb-0 max-[700px]:grid-cols-[minmax(0,1fr)_7.25rem] max-[700px]:gap-x-4 max-[700px]:gap-y-2.5 max-[700px]:py-5"
          >
            <div className="min-w-0 max-[700px]:contents">
              <PubTitle pub={pub} />
              <div className="min-w-0">
                <p
                  className="pub-authors m-0 [text-wrap:normal] text-[0.82rem] leading-[1.6] text-fg-secondary"
                  dangerouslySetInnerHTML={{
                    __html: formatAuthorsHtml(pub.authorsHtml),
                  }}
                />
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span
                    className={
                      'text-[0.78rem] leading-snug ' +
                      (isAccepted ? 'pub-venue-accepted' : 'pub-venue-preprint')
                    }
                  >
                    {venueLabel}
                  </span>
                  {pub.links.length > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-px bg-line max-[520px]:hidden"
                    />
                  )}
                  {pub.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pub-link inline-flex items-center gap-1 text-[0.76rem] font-medium leading-snug"
                    >
                      <IconFor kind={link.kind} />
                      <Letter3DSwap
                        text={link.label ? L(link.label) : t(`pubs.links.${link.kind}`)}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <PubThumb pub={pub} onPreview={onPreview} />
          </article>
        )
      })}
    </div>
  )
}

export default function SectionPubs() {
  const { t } = useTranslation()
  const [previewPub, setPreviewPub] = useState<Publication | null>(null)
  const hasUnderReview = underReviewPublications.length > 0

  return (
    <>
      <div className="mb-7 flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="m-0 text-[1.35rem] font-semibold text-fg-strong">
          <Letter3DSwap text={t('pubs.title')} />
        </h2>
      </div>

      <PublicationList items={acceptedPublications} onPreview={setPreviewPub} />

      {hasUnderReview && (
        <>
          <div
            className="my-7 flex items-center gap-3.5 text-[0.72rem] font-medium uppercase tracking-[0.08em] text-fg-tertiary"
            role="separator"
            aria-label={t('pubs.underReview')}
          >
            <span className="h-px flex-1 bg-line" />
            <span className="whitespace-nowrap">{t('pubs.underReview')}</span>
            <span className="h-px flex-1 bg-line" />
          </div>
          <PublicationList items={underReviewPublications} onPreview={setPreviewPub} />
        </>
      )}

      <PubFigureLightbox pub={previewPub} onClose={() => setPreviewPub(null)} />
    </>
  )
}
