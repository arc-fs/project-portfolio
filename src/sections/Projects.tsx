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
        <h2
          id="projects-title"
          className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] font-light tracking-[-0.02em]"
        >
          Projects
        </h2>
        <hr className="mt-7 w-16 border-t-2 border-accent" />
        <p className="mt-10 max-w-[38rem] font-serif text-xl leading-[1.6] sm:text-2xl">
          Two things I've worked on so far: a capstone I built with my team, and the portfolio you're reading.
        </p>

        <div className="mt-12 space-y-6 lg:mt-16 lg:space-y-8">
          <ProjectCard
            name={basilience.name}
            kind={basilience.kind}
            teaser={basilience.teaser}
            hint="Explore Basilience"
            onOpen={show('basilience')}
          >
            {/* Revealed on hover or keyboard focus (index.css .reveal-*); the modal shows it to everyone. */}
            <img
              src={basilience.image.src}
              alt=""
              aria-hidden
              width={basilience.image.width}
              height={basilience.image.height}
              loading="lazy"
              className="reveal-shot pointer-events-none absolute top-1/2 right-10 hidden w-[34%] max-w-[24rem] rounded-xl bg-white shadow-2xl lg:block dark:brightness-90"
            />
          </ProjectCard>
          <ProjectCard
            name={caglo.name}
            kind={caglo.kind}
            teaser={caglo.teaser}
            hint="View CagLo"
            onOpen={show('caglo')}
          />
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
  children?: ReactNode // optional visual revealed on hover
}

// One spotlight panel per project, same type scale for both. The name's button is stretched over the
// whole card (after:inset-0): one Tab stop, one name for screen readers, the whole card clickable.
// A button can't hold a heading, so it sits inside it; the card shows the focus ring instead.
function ProjectCard({ name, kind, teaser, hint, onOpen, children }: CardProps) {
  return (
    <article className="reveal project-stage relative overflow-hidden rounded-2xl border border-line p-6 sm:p-10 lg:min-h-[22rem] lg:p-14 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-accent">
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
        <p className="reveal-hint mt-8 inline-flex items-center gap-2 text-accent" aria-hidden>
          {hint} <ArrowRight className="size-4" />
        </p>
      </div>
      {children}
    </article>
  )
}
