import { useState } from 'react'
import { basilience as p, type Image } from '../data/projects'
import Lightbox from './Lightbox'

// Below this real width an image would barely grow in the viewer, so it stays a plain image.
const ZOOMABLE_WIDTH = 300
const label = 'text-sm font-medium'
const frame =
  'aspect-[9/19] w-full rounded-[1.25rem] border-[5px] border-neutral-900 bg-white object-cover object-top'

// Basilience modal content. Source order is the reading order (identity → overview → device → features →
// screens → my part → built with); from lg up the grid moves the visuals into the left column.
export default function BasilienceDetails({ titleId }: { titleId: string }) {
  const [viewing, setViewing] = useState<Image | null>(null)

  function zoomable(img: Image, buttonClass: string, imgClass: string) {
    return (
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`View larger: ${img.alt}`}
        onClick={() => setViewing(img)}
        className={`block w-full cursor-zoom-in transition-shadow hover:ring-2 hover:ring-accent/60 ${buttonClass}`}
      >
        <img src={img.src} alt="" width={img.width} height={img.height} className={imgClass} />
      </button>
    )
  }

  return (
    <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <header className="lg:col-span-2">
        <h2
          id={titleId}
          className="font-serif text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-light tracking-[-0.02em]"
        >
          {p.name}
        </h2>
        <p className="mt-3 font-serif text-xl text-muted italic">{p.kind}</p>
      </header>

      <p className="text-lg leading-[1.7] lg:col-start-2 lg:row-start-2">{p.summary}</p>

      {/* The illustration has a white background, so it sits on a white plate in both themes. */}
      <div className="lg:col-start-1 lg:row-span-2 lg:row-start-2">
        {zoomable(p.image, 'rounded-xl', 'h-auto w-full rounded-xl bg-white dark:brightness-90')}
      </div>

      <section aria-labelledby="basilience-features" className="lg:col-start-2 lg:row-start-3">
        <h3 id="basilience-features" className={label}>
          What it does
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.6] text-muted marker:text-accent">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="basilience-screens"
        className="rounded-2xl border border-line bg-ink/[0.03] p-5 lg:col-start-1 lg:row-span-2 lg:row-start-4 lg:self-start"
      >
        <h3 id="basilience-screens" className="sr-only">
          App screens
        </h3>
        <ul className="flex items-start justify-center gap-3 sm:gap-5">
          {p.screens.map((s) => (
            <li key={s.src} className="w-1/3 max-w-[9rem]">
              {s.width >= ZOOMABLE_WIDTH ? (
                zoomable(s, 'rounded-[1.25rem]', frame)
              ) : (
                <img src={s.src} alt={s.alt} width={s.width} height={s.height} className={frame} />
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="basilience-role" className="lg:col-start-2 lg:row-start-4">
        <h3 id="basilience-role" className={label}>
          My part
        </h3>
        <p className="mt-3 leading-[1.7] text-muted">{p.role}</p>
      </section>

      <section aria-labelledby="basilience-stack" className="lg:col-start-2 lg:row-start-5">
        <h3 id="basilience-stack" className={label}>
          Built with
        </h3>
        <dl className="mt-3 space-y-3 leading-[1.7]">
          {p.stack.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd className="text-muted">{s.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Lightbox image={viewing} onClose={() => setViewing(null)} />
    </div>
  )
}
