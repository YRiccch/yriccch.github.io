import { useTranslation } from 'react-i18next'
import { Letter3DSwap } from '../components/Letter3DSwap'

export default function PlaygroundView() {
  const { t } = useTranslation()

  return (
    <section aria-labelledby="playground-title">
      <h1 id="playground-title" className="mb-6 text-2xl font-bold text-fg-strong">
        <Letter3DSwap text={t('playground.title')} />
      </h1>
      {/* Mount the current experiment here in place of the empty state. */}
      <p className="grid min-h-56 place-items-center rounded-xl border border-dashed border-line p-6 text-sm text-fg-tertiary">
        {t('playground.empty')}
      </p>
    </section>
  )
}
