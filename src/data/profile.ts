import { BookOpen, Puzzle, Telescope, type LucideIcon } from 'lucide-react'

export const profile = {
  name: 'Angelo Caguiat',
  role: 'Aspiring full-stack developer.',
  intro:
    "Interested in building web applications, designing systems, and understanding how things work behind the scenes.",
  portrait: '/images/angelo-portrait.jpg',
  links: [
    { label: 'See projects', href: '#projects' },
    { label: 'Get in touch', href: '#contact' },
  ],
}

// Shown on the coin's back face, in this order, between portrait flips.
export const traits: { label: string; Icon: LucideIcon }[] = [
  { label: 'Problem Solver', Icon: Puzzle },
  { label: 'Curious Mind', Icon: Telescope },
  { label: 'Continuous Learner', Icon: BookOpen },
]
