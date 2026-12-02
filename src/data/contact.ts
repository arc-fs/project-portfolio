// Content for the Contact section. `detail` is shown under a link (the address, for visitors without a mail app).
export const contact: {
  heading: string
  intro: string
  links: { label: string; href: string; detail?: string }[]
} = {
  heading: 'Your call.',
  intro:
    "If you have a project, an opportunity, or a question about something I've built, I'd be glad to hear from you.",
  links: [
    { label: 'Email', href: 'mailto:angelo.rcaguiat@gmail.com', detail: 'angelo.rcaguiat@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/arc-fs' },
    { label: 'Facebook', href: 'https://www.facebook.com/angelocaguiat10' },
  ],
}
