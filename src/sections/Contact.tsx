import { ArrowUpRight } from 'lucide-react'
import { contact } from '../data/contact'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-32">
        <h2
          id="contact-title"
          className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] font-light tracking-[-0.02em]"
        >
          {contact.heading}
        </h2>
        <hr className="mt-7 w-16 border-t-2 border-accent" />
        <p className="mt-10 max-w-[38rem] font-serif text-xl leading-[1.6] sm:text-2xl">{contact.intro}</p>

        <ul className="mt-12 space-y-4 lg:mt-16">
          {contact.links.map((link) => {
            // Mail links open the visitor's mail app; web links open in a new tab.
            const external = !link.href.startsWith('mailto:')
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...(external && { target: '_blank', rel: 'noreferrer' })}
                  className="group inline-flex items-center gap-3 rounded font-serif text-[clamp(2rem,4vw,3rem)] leading-tight font-light decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent hover:underline"
                >
                  {link.label}
                  <ArrowUpRight
                    className="size-[0.6em] text-accent transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                    aria-hidden
                  />
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
                {link.detail && <p className="mt-1 break-all text-muted">{link.detail}</p>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
