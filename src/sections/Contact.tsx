import { ArrowUpRight } from 'lucide-react'
import { contact } from '../data/contact'

// The call: a short, centred statement in a gold frame. On phones the links stack and a link's detail
// (the email address) sits right under it; from sm up the links share a row and details sit below it.
export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 border-t border-line">
      <div className="px-4 py-10 text-center sm:px-6 sm:py-20 lg:py-32">
        <div className="contact-frame mx-auto max-w-2xl rounded-2xl px-4 py-7 sm:rounded-[2rem] sm:px-6 sm:py-16">
          <h2
            id="contact-title"
            className="font-serif text-[clamp(2.25rem,7vw,5rem)] leading-none font-light tracking-[-0.02em]"
          >
            {contact.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-[30rem] font-serif text-base leading-[1.6] text-balance sm:mt-6 sm:text-xl">
            {contact.intro}
          </p>
          <ul className="mt-6 flex flex-col items-center gap-2 sm:mt-10 sm:flex-row sm:justify-center sm:gap-10">
            {contact.links.map((link) => {
              // Mail links open the visitor's mail app; web links open in a new tab.
              const external = !link.href.startsWith('mailto:')
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(external && { target: '_blank', rel: 'noreferrer' })}
                    className="group inline-flex items-center gap-2 rounded font-serif text-xl font-light decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent hover:underline sm:text-3xl"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="size-4 text-accent transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 sm:size-5"
                      aria-hidden
                    />
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                  {link.detail && <p className="text-xs break-all text-muted sm:hidden">{link.detail}</p>}
                </li>
              )
            })}
          </ul>
          {contact.links
            .filter((link) => link.detail)
            .map((link) => (
              // The row above ends in an arrow, so its words sit half an arrow left of centre: match them.
              <p key={link.href} className="mt-6 hidden break-all text-muted sm:block sm:-translate-x-3.5">
                {link.detail}
              </p>
            ))}
        </div>
      </div>
    </section>
  )
}
