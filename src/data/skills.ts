export interface SkillGroup {
  title: string
  tags: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    tags: [
      'React',
      'TypeScript',
      'JavaScript',
      'Next.js',
      'Angular',
      'Vue.js',
      'Zustand',
      'NgRx',
      'Chart.js',
      'Zod',
      'Design systems',
      'Web performance',
    ],
  },
  {
    title: 'Leadership',
    tags: ['Team leadership', 'Mentoring', 'Code review', 'Architecture & release ownership'],
  },
  {
    title: 'Styling & design',
    tags: [
      'HTML5',
      'Semantic HTML',
      'CSS',
      'SASS',
      'Tailwind CSS',
      'Material Design',
      'Angular Material',
      'PrimeNG',
      'Figma',
    ],
  },
  {
    title: 'Backend & data',
    tags: [
      'Node.js',
      'Fastify',
      'Express.js',
      'Python',
      'GraphQL',
      'gRPC',
      'Microservices',
      'PostgreSQL',
      'MongoDB',
      'Prisma',
      'Drizzle ORM',
      'Redis',
      'Kafka',
      'Socket.io',
      'Twilio',
      'Zoom Web SDK',
    ],
  },
  {
    title: 'DevOps & infrastructure',
    tags: [
      'AWS',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'GitHub Actions',
      'Cloudflare (DNS, CDN, R2)',
      'Firebase / Cloud Firestore',
      'Hetzner',
      'UptimeRobot',
      'Brevo',
    ],
  },
  {
    title: 'Testing & monitoring',
    tags: ['Playwright', 'Datadog', 'Sentry'],
  },
  {
    title: 'Mobile & desktop',
    tags: ['Flutter / Dart', 'Electron'],
  },
  {
    title: 'Build & tooling',
    tags: [
      'Vite',
      'Webpack',
      'Yarn',
      'Storybook',
      'Git',
      'GitHub',
      'Jira / Redmine',
      'Notion',
      'PowerShell',
    ],
  },
]
