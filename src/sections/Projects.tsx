import { ArrowRight } from 'lucide-react'
import { useState, type MouseEvent, type ReactNode } from 'react'
import BasilienceDetails from '../components/BasilienceDetails'
import CagLoDetails from '../components/CagLoDetails'
import ProjectDialog from '../components/ProjectDialog'
import { basilience, caglo } from '../data/projects'

type ProjectId = 'basilience' | 'caglo'
const titleId = 'project-dialog-title'

export default function Projects() {
  const [open, setOpen] = useState<{ id: ProjectId; trigger: HTMLElement } | null>(null)
  const show = (id: ProjectId) => (e: MouseEvent<HTMLButtonElement>) => setOpen({ id, trigger: e.currentTarget })

  return (
    <section id="projects" aria-labelledby="projects-title" className="projects-spot scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-32">
        {/* The page's strongest opening (the main event): the largest heading, and from 1150px up a two-column
            spread with the intro beside it, bottom-aligned. Narrower, the intro column would be too thin, so they stack. */}
        <div className="min-[1150px]:grid min-[1150px]:grid-cols-[auto_minmax(0,30rem)] min-[1150px]:items-end min-[1150px]:justify-between min-[1150px]:gap-x-16">
          <h2
            id="projects-title"
            className="font-serif text-[clamp(3.5rem,7vw,6rem)] leading-[0.95] font-light tracking-[-0.03em]"
          >
            Projects
          </h2>
          <p className="mt-6 max-w-[38rem] font-serif text-xl leading-[1.6] sm:text-2xl min-[1150px]:mt-0 min-[1150px]:pb-2">
            Two things I've worked on so far: a capstone I built with my team, and the portfolio you're reading.
          </p>
        </div>

        <div className="mt-12 space-y-6 lg:mt-16 lg:space-y-8">
          <ProjectCard
            name={basilience.name}
            kind={basilience.kind}
            teaser={basilience.teaser}
            hint="Explore Basilience"
            onOpen={show('basilience')}
            columns="lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"
          >
            {/* The device with one app screen in front of it. The cutaway has a white background. */}
            <div className="pb-6 sm:pb-8">
              <img
                {...basilience.image}
                loading="lazy"
                className="h-auto w-[88%] rounded-xl bg-white shadow-2xl dark:brightness-90"
              />
              <img
                {...basilience.screens[1]}
                loading="lazy"
                className="absolute right-0 bottom-0 h-auto w-[24%] rounded-[1rem] border-4 border-neutral-900 bg-white shadow-2xl sm:rounded-[1.25rem] sm:border-[5px] dark:brightness-90"
              />
            </div>
          </ProjectCard>
          <ProjectCard
            name={caglo.name}
            kind={caglo.kind}
            teaser={caglo.teaser}
            hint="View CagLo"
            onOpen={show('caglo')}
            columns="lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
          >
            <img
              {...caglo.image}
              loading="lazy"
              className="h-auto w-full rounded-xl border border-line shadow-2xl"
            />
          </ProjectCard>
        </div>
      </div>

      <ProjectDialog
        open={open !== null}
        labelledBy={titleId}
        wide={open?.id === 'basilience'}
        returnFocusTo={open?.trigger ?? null}
        onClose={() => setOpen(null)}
      >
        {open?.id === 'basilience' && <BasilienceDetails titleId={titleId} />}
        {open?.id === 'caglo' && <CagLoDetails titleId={titleId} />}
      </ProjectDialog>
    </section>
  )
}

type CardProps = {
  name: string
  kind: string
  teaser: string
  hint: string
  onOpen: (e: MouseEvent<HTMLButtonElement>) => void
  columns: string // lg grid split: the wider the visual column, the more the project leads
  children: ReactNode // the project's visual
}

// One spotlight panel per project, same type scale for both: text, then the visual (beside it from lg).
// The name's button is stretched over the whole card (after:inset-0): one Tab stop, one name, the whole
// card clickable. A button can't hold a heading, so it sits inside it; the card shows the focus ring.
function ProjectCard({ name, kind, teaser, hint, onOpen, columns, children }: CardProps) {
  return (
    <article
      className={`reveal project-stage relative grid items-center gap-10 overflow-hidden rounded-2xl border border-line p-6 sm:p-10 lg:gap-12 lg:p-14 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-accent ${columns}`}
    >
      <div className="max-w-[34rem]">
        <h3 className="font-serif text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-light tracking-[-0.02em]">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={onOpen}
            className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
          >
            {name}
          </button>
        </h3>
        <p className="mt-3 font-serif text-xl text-muted italic">{kind}</p>
        <p className="mt-6 text-lg leading-[1.7]">{teaser}</p>
        <p className="mt-8 inline-flex items-center gap-2 text-accent" aria-hidden>
          {hint} <ArrowRight className="size-4" />
        </p>
      </div>
      {/* pointer-events-none lets clicks reach the stretched button underneath. */}
      <div className="project-shot pointer-events-none relative">{children}</div>
    </article>
  )
}
