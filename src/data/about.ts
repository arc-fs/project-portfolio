// Content for the About section. Chapters follow the order of `traits` in profile.ts.
export const about: { heading: string; intro: string[]; stories: Record<string, string> } = {
  heading: 'The other side of the coin',
  intro: [
    "I'm a fourth-year IT student. I chose this field because I like turning an idea into something that actually works. Right now I'm building CagLo while preparing for my on-the-job training.",
  ],
  // Keyed by trait label (must match profile.ts).
  stories: {
    'Problem Solver':
      "On our capstone project, Basilience, I helped plan the system's workflows, talked through approaches with my team, and reviewed implementations. When an idea was easier to show than to explain, I'd put together a rough AI-assisted prototype to share.",
    'Curious Mind':
      'I want to know what happens behind an app: how the frontend talks to the backend, how data is handled, and how the parts fit together.',
    'Continuous Learner':
      'I learn by building, experimenting and talking ideas through. I use AI-assisted coding to explore, but I want to understand the logic behind the code, not just accept it. Next for me: backend development, database design and complete web applications.',
  },
}
