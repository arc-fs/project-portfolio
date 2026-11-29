// Content for the Contact section. `detail` is shown under a link (the address, for visitors without a mail app).
export const contact: {
  heading: string
  intro: string
  links: { label: string; href: string; detail?: string }[]
} = {
  heading: 'Your call.',
  intro:
    "I'm a fourth-year IT student preparing for my on-the-job training. If you'd like to talk about a project or an opportunity, you can find me here.",
  links: [
    { label: 'Email', href: 'mailto:angelo.rcaguiat@gmail.com', detail: 'angelo.rcaguiat@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/arc-fs' },
    { label: 'Facebook', href: 'https://www.facebook.com/angelocaguiat10' },
  ],
}
