import * as m from 'motion/react-m'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AnimatePresence } from 'motion/react'
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Trophy,
  Wrench,
  X,
} from 'lucide-react'
import { SECTION_IDS } from '../config/site'
import {
  timelineNodes,
  type ClusteredTimelineEvent,
  type TimelineEventCategory,
  type TimelineEventLink,
} from '../data/timeline'
import { imageSource } from '../data/imageSources'
import { useAnimationActivity } from '../hooks/useAnimationActivity'
import { useLocale } from '../hooks/useLocale'
import { Letter3DSwap } from './Letter3DSwap'
import { LocaleSwap } from './LocaleSwap'
import './SectionTimeline.css'

/** Perforated postage-stamp silhouette path (viewBox 0 0 100 100). */
const STAMP_OUTLINE_PATH = [
  'M 4 4 H 11',
  'a 3 3 0 0 0 6 0 h 6 a 3 3 0 0 0 6 0 h 6 a 3 3 0 0 0 6 0 h 6',
  'a 3 3 0 0 0 6 0 h 6 a 3 3 0 0 0 6 0 h 6 a 3 3 0 0 0 6 0 h 6',
  'a 3 3 0 0 0 6 0 H 96 V 11',
  'a 3 3 0 0 0 0 6 v 6 a 3 3 0 0 0 0 6 v 6 a 3 3 0 0 0 0 6 v 6',
  'a 3 3 0 0 0 0 6 v 6 a 3 3 0 0 0 0 6 v 6 a 3 3 0 0 0 0 6 v 6',
  'a 3 3 0 0 0 0 6 V 96 H 89',
  'a 3 3 0 0 0 -6 0 h -6 a 3 3 0 0 0 -6 0 h -6 a 3 3 0 0 0 -6 0 h -6',
  'a 3 3 0 0 0 -6 0 h -6 a 3 3 0 0 0 -6 0 h -6 a 3 3 0 0 0 -6 0 h -6',
  'a 3 3 0 0 0 -6 0 H 4 V 89',
  'a 3 3 0 0 0 0 -6 v -6 a 3 3 0 0 0 0 -6 v -6 a 3 3 0 0 0 0 -6 v -6',
  'a 3 3 0 0 0 0 -6 v -6 a 3 3 0 0 0 0 -6 v -6 a 3 3 0 0 0 0 -6 v -6',
  'a 3 3 0 0 0 0 -6 V 4 Z',
].join(' ')

function CategoryIcon({ category, size = 12 }: { category: TimelineEventCategory; size?: number }) {
  switch (category) {
    case 'paper':
      return <BookOpen size={size} aria-hidden="true" />
    case 'milestone':
      return <Compass size={size} aria-hidden="true" />
    case 'award':
      return <Trophy size={size} aria-hidden="true" />
    case 'build':
      return <Wrench size={size} aria-hidden="true" />
  }
}

function StampArtwork({ stamp }: { stamp: NonNullable<ClusteredTimelineEvent['stamp']> }) {
  const isPeach = stamp.accent === 'peach'
  return (
    <svg
      viewBox="0 0 100 100"
      className="block h-full w-full select-none"
      aria-hidden="true"
    >
      <path d={STAMP_OUTLINE_PATH} fill="var(--ct-sticker-rim)" />
      <rect
        x="12"
        y="12"
        width="76"
        height="76"
        rx="4"
        fill={isPeach ? '#e88b6b' : '#2f343c'}
      />
      <rect
        x="16.5"
        y="16.5"
        width="67"
        height="67"
        rx="2.5"
        fill="none"
        stroke={isPeach ? 'rgba(43,23,16,0.34)' : 'rgba(244,162,132,0.45)'}
        strokeWidth="1.2"
        strokeDasharray="2.5 2.5"
      />
      <text
        x="50"
        y="32"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.6"
        fill={isPeach ? '#2b1710' : '#f4a284'}
        fontFamily="Inter, system-ui, sans-serif"
      >
        {stamp.top}
      </text>
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fontSize="24"
        fontWeight="800"
        letterSpacing="-0.5"
        fill={isPeach ? '#2b1710' : '#f7f4ef'}
        fontFamily="Inter, system-ui, sans-serif"
      >
        {stamp.main}
      </text>
    </svg>
  )
}

function StickerVisual({ event, lead }: { event: ClusteredTimelineEvent; lead: boolean }) {
  if (event.stickerKind === 'trophy') {
    return (
      <svg viewBox="0 0 28 28" className="block h-full w-full" aria-hidden="true">
        <Trophy x={2} y={2} size={24} color="#fff7e6" fill="#fff7e6" strokeWidth={3.6} />
        <Trophy x={2} y={2} size={24} color="#96581b" fill="#ffc857" strokeWidth={1.3} />
        <path d="m14 6.8 1.1 2.3 2.5.4-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.4z" fill="#fff7d6" />
      </svg>
    )
  }

  if (event.stickerKind === 'stamp' && event.stamp) {
    return <StampArtwork stamp={event.stamp} />
  }

  const imgProps = event.image ? imageSource(event.image) : null
  const isPaper = event.stickerKind === 'paper'
  const isEmblem = event.stickerKind === 'emblem'
  const frameClass = isPaper
    ? 'ct-sticker-frame ct-sticker-paper'
    : isEmblem
      ? 'ct-sticker-frame ct-sticker-emblem'
      : 'ct-sticker-frame ct-sticker-photo'

  return (
    <div className={frameClass}>
      {imgProps && (
        <div
          className={
            'h-full w-full overflow-hidden ' +
            (isEmblem
              ? 'rounded-[15px] bg-[#f7f7f7]'
              : 'rounded-[7px] bg-white')
          }
        >
          <img
            {...imgProps}
            sizes={lead && !isPaper ? '(max-width: 440px) 42vw, 164px' : '88px'}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className={
              'block h-full w-full pointer-events-none ' +
              (isPaper ? 'object-contain p-0.5' : 'object-cover')
            }
          />
        </div>
      )}
    </div>
  )
}

function EventActionLink({
  link,
  onNavigateRoute,
  variant = 'inline',
}: {
  link: TimelineEventLink
  onNavigateRoute: (path: string) => void
  variant?: 'inline' | 'pill'
}) {
  const { L } = useLocale()

  const baseClass =
    variant === 'pill'
      ? 'inline-flex items-center gap-1.5 rounded-full border border-line bg-hover/60 px-3 py-1.5 text-xs font-medium text-fg-strong transition-colors hover:border-highlight hover:text-fg-strong'
      : 'ct-accent-text group/link inline-flex items-center gap-1 text-[11px] font-semibold transition-transform duration-200 hover:translate-x-0.5'

  if (link.kind === 'route') {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onNavigateRoute(link.path)
        }}
        className={baseClass}
      >
        <span>{L(link.label)}</span>
        <ArrowUpRight size={12} aria-hidden="true" />
      </button>
    )
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={baseClass}
    >
      <span>{L(link.label)}</span>
      <ArrowUpRight size={12} aria-hidden="true" />
    </a>
  )
}

function EventDetailModal({
  event,
  onClose,
  onNavigateRoute,
}: {
  event: ClusteredTimelineEvent | null
  onClose: () => void
  onNavigateRoute: (path: string) => void
}) {
  const { t } = useTranslation()
  const { L } = useLocale()
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!event || !dialog) return
    const opener = document.activeElement
    const controls = dialog.querySelectorAll<HTMLElement>('button, a[href]')
    const firstControl = controls[0]
    const lastControl = controls[controls.length - 1]
    firstControl?.focus({ preventScroll: true })
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'Tab') {
        const boundary = e.shiftKey ? firstControl : lastControl
        if (document.activeElement === boundary) {
          e.preventDefault()
          const nextControl = e.shiftKey ? lastControl : firstControl
          nextControl?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [event, onClose])

  if (typeof document === 'undefined') return null

  const heroImage = event?.previewImage ?? event?.image

  return createPortal(
    <AnimatePresence>
      {event && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={L(event.title)}
          className="ct-modal-scope fixed inset-0 z-[1000] flex items-center justify-center bg-black/75 p-5 backdrop-blur-md"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-line bg-card shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t('timeline.close')}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white transition-colors hover:bg-black/70"
            >
              <X size={15} />
            </button>

            <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden border-b border-line bg-hover/40 p-5">
              {heroImage ? (
                <img
                  {...imageSource(heroImage)}
                  sizes="(max-width: 500px) 92vw, 440px"
                  alt={L(event.title)}
                  decoding="async"
                  className={
                    'max-h-[250px] w-auto max-w-full rounded-lg shadow-md ' +
                    (event.stickerKind === 'paper' ? 'bg-white p-2 object-contain' : 'object-cover')
                  }
                />
              ) : event.stickerKind === 'trophy' || event.stamp ? (
                <div className="h-36 w-36 drop-shadow-[0_12px_24px_rgba(0,0,0,0.28)]">
                  <StickerVisual event={event} lead />
                </div>
              ) : null}
            </div>

            <div className="p-5">
              <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px]">
                <span className="ct-badge-highlight inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium">
                  <CategoryIcon category={event.category} size={11} />
                  {t(`timeline.categories.${event.category}`)}
                </span>
                <span className="tabular-nums text-fg-tertiary">{L(event.date)}</span>
              </div>

              <h3 className="m-0 text-base font-semibold leading-snug text-fg-strong">
                {L(event.title)}
              </h3>
              {event.summary && (
                <p className="m-0 mt-2 text-[0.88rem] leading-relaxed text-fg-secondary">
                  {L(event.summary)}
                </p>
              )}

              {(event.link || event.secondaryLink) && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {event.link && (
                    <EventActionLink
                      link={event.link}
                      onNavigateRoute={(path) => {
                        onClose()
                        onNavigateRoute(path)
                      }}
                      variant="pill"
                    />
                  )}
                  {event.secondaryLink && (
                    <EventActionLink
                      link={event.secondaryLink}
                      onNavigateRoute={(path) => {
                        onClose()
                        onNavigateRoute(path)
                      }}
                      variant="pill"
                    />
                  )}
                </div>
              )}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function useIsCompactViewport() {
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 640px)').matches : false,
  )

  useEffect(() => {
    const query = window.matchMedia('(max-width: 640px)')
    const onChange = (e: MediaQueryListEvent) => setCompact(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return compact
}

function EventPreview({ event }: { event: ClusteredTimelineEvent }) {
  const { t } = useTranslation()
  const { L } = useLocale()

  return (
    <>
      <div className="mb-1 flex items-baseline justify-between gap-2 text-[11px]">
        <span className="ct-accent-text inline-flex items-center gap-1 font-medium">
          <CategoryIcon category={event.category} size={11} />
          {t('timeline.categories.' + event.category)}
        </span>
        <span className="tabular-nums text-fg-tertiary">{L(event.date)}</span>
      </div>
      <div className="text-[13px] font-semibold leading-snug text-fg-strong">
        {L(event.title)}
      </div>
      {event.summary && (
        <p className="m-0 mt-1 text-xs leading-relaxed text-fg-secondary">
          {L(event.summary)}
        </p>
      )}
    </>
  )
}

export default function SectionTimeline() {
  const { t } = useTranslation()
  const { L } = useLocale()
  const navigate = useNavigate()
  const compact = useIsCompactViewport()
  const { ref: activityRef, active: animActive } = useAnimationActivity<HTMLElement>()
  const [previewId, setPreviewId] = useState<string | null>(null)
  const [pinnedId, setPinnedId] = useState<string | null>(null)
  const [modalEvent, setModalEvent] = useState<ClusteredTimelineEvent | null>(null)
  const closeModal = useCallback(() => setModalEvent(null), [])
  const activeId = previewId ?? pinnedId
  const activeStickerRef = useRef<HTMLButtonElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const sticker = activeStickerRef.current
    const preview = previewRef.current
    const row = preview?.offsetParent
    if (compact || !sticker || !preview || !(row instanceof HTMLElement)) return

    const positionPreview = () => {
      const bounds = sticker.getBoundingClientRect()
      const center = bounds.left + bounds.width / 2
      const width = preview.getBoundingClientRect().width
      const gutter = 12
      const rightLimit = document.documentElement.clientWidth - gutter - width
      const left = Math.max(gutter, Math.min(center - width / 2, rightLimit))
      const rowBounds = row.getBoundingClientRect()
      preview.style.left = `${left - rowBounds.left}px`
      preview.style.top = `${bounds.bottom - rowBounds.top + 10}px`
      preview.style.setProperty('--ct-tip-x', `${center - left}px`)
    }

    positionPreview()
    const observer = new ResizeObserver(positionPreview)
    observer.observe(row)
    observer.observe(sticker)
    window.addEventListener('resize', positionPreview)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', positionPreview)
    }
  }, [activeId, compact])

  useEffect(() => {
    if (!activeId || modalEvent) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewId(null)
        setPinnedId(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeId, modalEvent])

  return (
    <section
      id={SECTION_IDS.timeline}
      ref={activityRef}
      aria-labelledby="timeline-heading"
      data-anim-active={animActive}
      className="ct-root mb-16"
    >
      <h2
        id="timeline-heading"
        className="mb-7 mt-0 text-[1.35rem] font-semibold text-fg-strong"
      >
        <Letter3DSwap text={t('timeline.title')} />
      </h2>

      <div className="ct-list">
        {timelineNodes.map((node, nodeIndex) => {
          const lead = node.events.find((event) => event.id === node.leadEventId) ?? node.events[0]
          if (!lead) return null
          const stickers = [lead, ...node.events.filter((event) => event !== lead)]
          const activeEvent = stickers.find((event) => event.id === activeId)
          const isPinned = node.events.some((event) => event.id === pinnedId)
          const inlinePreviewId = 'timeline-preview-' + node.id

          return (
            <article key={node.id} className="ct-node" data-expanded={!!activeEvent}>
              <div className="ct-year">
                <time dateTime={node.year}>{node.year}</time>
                <span><LocaleSwap>{L(node.location)}</LocaleSwap></span>
              </div>

              <div className="ct-node-anchor">
                <button
                  type="button"
                  aria-expanded={isPinned}
                  aria-controls={inlinePreviewId}
                  aria-label={node.year + ' · ' + L(node.location)}
                  className="ct-radar-anchor"
                  style={{ '--ct-pulse-delay': (nodeIndex * 0.55) + 's' } as CSSProperties}
                  onClick={() => {
                    setPreviewId(null)
                    setPinnedId(isPinned ? null : lead.id)
                  }}
                >
                  <span className="ct-radar-wave" aria-hidden="true" />
                  <span className="ct-radar-core" aria-hidden="true" />
                </button>
              </div>

              <div
                className="ct-node-content"
                onPointerLeave={(e) => {
                  if (e.pointerType !== 'touch' && !e.currentTarget.querySelector(':focus-visible')) {
                    setPreviewId(null)
                  }
                }}
              >
                <div className="ct-cluster-stage">
                  {stickers.map((event, index) => {
                    const isLead = event === lead
                    const isActive = event === activeEvent

                    return (
                      <div
                        key={event.id}
                        className="ct-sticker-card"
                        data-lead={isLead}
                        data-kind={event.stickerKind}
                        data-focused={isActive}
                        style={{ '--ct-order': stickers.length - index } as CSSProperties}
                      >
                        <button
                          type="button"
                          ref={isActive ? activeStickerRef : undefined}
                          className="ct-sticker-btn"
                          aria-label={L(event.title) + ' (' + L(event.date) + ')'}
                          onPointerEnter={(e) => {
                            if (e.pointerType !== 'touch') setPreviewId(event.id)
                          }}
                          onFocus={(e) => {
                            if (e.currentTarget.matches(':focus-visible')) setPreviewId(event.id)
                          }}
                          onBlur={() => setPreviewId((current) => current === event.id ? null : current)}
                          onClick={(e) => {
                            if (compact && e.detail !== 0 && pinnedId !== event.id) {
                              setPreviewId(null)
                              setPinnedId(event.id)
                            } else {
                              setModalEvent(event)
                            }
                          }}
                        >
                          <div className="relative h-full w-full" aria-hidden="true">
                            <StickerVisual event={event} lead={isLead} />
                            {event.badge && (
                              <span className="ct-sticker-badge">
                                {typeof event.badge === 'string' ? event.badge : L(event.badge)}
                              </span>
                            )}
                          </div>
                        </button>
                      </div>
                    )
                  })}
                </div>

                <div id={inlinePreviewId}>
                  {activeEvent && (
                    <div
                      ref={previewRef}
                      className={compact ? 'ct-mobile-glass-card' : 'ct-glass-card'}
                      aria-hidden={!isPinned && !compact}
                    >
                      <EventPreview event={activeEvent} />
                    </div>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <EventDetailModal
        event={modalEvent}
        onClose={closeModal}
        onNavigateRoute={(path) => void navigate(path)}
      />
    </section>
  )
}
