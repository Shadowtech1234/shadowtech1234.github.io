// Starter copy. Replace with your own details before publishing.
export const profile = {
  name: 'Theenash',
  intro: 'I build things with code.',
  about: 'Hi, my name is Theenash. I am currently a high schooler who is into computers and math. I like programming, robotics, and I like aerospace and aspire to become an areospace engineer in the future',
  now: 'Working on RoboPine, an robotics tracker app for robotics teams for RECF competions.',
  skills: ['C++','Python','Java','C','JavaScript','ML','TypeScript', 'React', 'Vite', 'CSS', 'WebGL', 'Git'],
  // Optional root-relative URL of a PDF in public/.
  resumeUrl: '',
  links: [] as { label: string; url: string }[],
}

export type Milestone = {
  title: string
  description: string
  date?: string
  links?: { label: string; url: string }[]
}

export const milestones: Record<string, Milestone[]> = {
  Experience: [
    {
      title: 'Compeitive Robotics',
      description: 'I do competive robotics at my school and have qualifed for state champtionships for the past 2 years. And have also won the Design Award.',
    },
    {
      title: 'Programming teacher and coach',
      description: 'I have taught middle schoolers how to code for 2 different robotics camps',
    },
    {
      title: 'Personal Programming Projects',
      description: 'I have made many pet projects over the years, including this website!',
      links: [{ label: 'Projects', url: '/projects' }],
    },
  ],
  Education: [
    {
      title: 'AP Classes taken',
      description: 'I have taken AP Computer Science P, and also AP United States Government and Politics',
    },
    {
      title: 'AP Classes taking currently',
      description: 'I am currently taking AP Physics 1, AP Calculus AB, AP Statistics, AP Computer Science A, and AP United States History',
    },
  ],
  'Achievements & awards': [
    {
      title: 'Design Award',
      description: 'My team and I had won the Design award for robotics',
    },
    {
      title: 'Hack Club StarDance Summer Award',
      description: 'I competed in the Hack Club Stardance event and recived an award for it',
    },
    {
      title: 'NASA Space Apps Challenge 2026 Harmonization of MODIS and VIIRS Hot Spots',
      description: 'I competed in the NASA Space Apps Challenge 2026 and made Satilite Fire Explorer with my team which is a tool for the Harmonization of MODIS and VIIRS Hot Spots',
    },
  ],
  'Hackathons & events': [],
}

