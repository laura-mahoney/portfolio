import type { IconName } from '../components/Icon';

/** Site-wide copy and contact links. */
export const site = {
  name: 'Laura Mahoney',
  role: 'Senior Software Engineer',
  url: 'https://lauramahoney.dev',
  /** Shown when someone shares a link to the site. 1200 by 630. */
  shareImage: {
    src: '/images/share.jpg',
    alt: 'Laura Mahoney, Senior Software Engineer, Applied AI and full-stack products, beside the sleepy purple moon from Weather Wizard.',
  },
  title: 'Senior Software Engineer, Applied AI & Product Engineering',
  description:
    'Laura Mahoney is a senior software engineer building full-stack products and applied AI systems.',
  statement: 'I build thoughtful, reliable software, from full-stack products to applied AI systems.',
  intro:
    'I’m a senior software engineer and UC Berkeley graduate with experience across fintech, proptech and public-interest technology. At Change.org I was the technical lead for AI-assisted editing of petition drafts, from product requirements to production. I also compared prompts in LangSmith and ran A/B tests.',
  facts: [
    { label: 'Most recently', value: 'Senior Software Engineer at Change.org' },
    { label: 'Before that', value: 'HomeLight and LendStreet' },
    { label: 'Building now', value: 'Meridian AI, a financial research assistant' },
  ],
  email: 'lauracamillemahoney@gmail.com',
  github: 'https://github.com/laura-mahoney',
  linkedin: 'https://www.linkedin.com/in/laura-mahoney/',
  year: 2026,
  /** The apps run on a hosting plan that puts them to sleep when nobody is using them. */
  wakeNote: 'Live apps can take a minute or so to wake up.',
};

/** `title` is the bold part people skim, and `detail` finishes the thought. */
type Entry = { title: string; detail: string };
type Job = { icon: IconName; company: string; role: string; dates: string; highlights: Entry[] };
type Skill = { icon: IconName; area: string; items: string };

const experience: Job[] = [
  {
    icon: 'megaphone',
    company: 'Change.org',
    role: 'Senior Software Engineer, Starter Onboarding',
    dates: 'September 2024 to December 2026',
    highlights: [
      {
        title: 'AI-assisted editing of petition drafts',
        detail:
          'Technical lead from start to finish: wrote the product requirements and technical design, built prototypes for two rounds of user research and a pilot, and built the ideas we chose for production.',
      },
      {
        title: 'Start a Recommended Petition',
        detail: 'Led a feature that recommended AI-drafted petitions to people after they signed one, based on the petition they signed.',
      },
      {
        title: 'Prototyping and user research',
        detail: 'Collaborated with design on dscout studies, and built the prototypes people tested.',
      },
      {
        title: 'Retrieval-augmented generation (RAG)',
        detail: 'Integrated RAG into AI-assisted petition editing, so generated content could include relevant external information.',
      },
      {
        title: 'Prompts and integrations',
        detail: 'Developed and evaluated prompts in LangSmith, and built the GraphQL integrations with the LLM service.',
      },
      {
        title: 'AI image generation',
        detail: 'Implemented the GraphQL resolver and mutation for the workflow, and configured its A/B experiment.',
      },
      {
        title: 'A/B tests on petition creation',
        detail:
          'In one A/B test, the winning version raised the share of petition starters who included a specific personal story from 21% to 30%.',
      },
      {
        title: 'Production reliability',
        detail: 'Diagnosed recurring production pod failures, restored capacity and coordinated the infrastructure fixes.',
      },
    ],
  },
  {
    icon: 'house',
    company: 'HomeLight',
    role: 'Senior Full Stack Software Engineer',
    dates: 'February 2020 to November 2023, senior from July 2022',
    highlights: [
      {
        title: 'Client dashboard',
        detail:
          'Worked with the consumer team to launch it. Meetings scheduled from leads rose 14%, and the number of returning users doubled.',
      },
      {
        title: 'Move Safe certification',
        detail: 'Delivered the certification, contributing to 20,000 agent sign-ups in two months.',
      },
      {
        title: 'Third-party API integrations',
        detail: 'Led integrations that saved more than $100,000 a year.',
      },
    ],
  },
  {
    icon: 'bank',
    company: 'LendStreet',
    role: 'Full Stack Software Engineer',
    dates: 'October 2017 to December 2019',
    highlights: [
      {
        title: 'Loan growth',
        detail:
          'Led projects on a small engineering team, working with business and product to increase loan originations by 30%.',
      },
      {
        title: 'Monolith to microservices',
        detail: 'Rewrote a legacy system using Angular and Ruby on Rails.',
      },
      { title: 'Loan funding', detail: 'Automated the process and improved security.' },
      {
        title: 'Third-party API integrations',
        detail: 'Integrated third-party APIs and optimized legacy systems to improve user experience, performance and reliability.',
      },
    ],
  },
];

const education: Entry[] = [
  { title: 'Foundations of Large Language Models', detail: 'Harvard Extension School, starting January 2027' },
  { title: 'Data Structures and Algorithms', detail: 'UC Berkeley Extension, starting January 2027' },
  { title: 'Software Engineering Fellowship', detail: 'Hackbright Academy, 2017' },
  { title: 'B.A. in Architecture', detail: 'University of California, Berkeley' },
];

const skills: Skill[] = [
  { icon: 'window', area: 'Product engineering', items: 'React, TypeScript, JavaScript, Angular, prototyping' },
  { icon: 'sparkle', area: 'Applied AI', items: 'LLM integration in production, retrieval-augmented generation (RAG), prompt evaluation with LangSmith, Anthropic and OpenAI APIs' },
  {
    icon: 'database',
    area: 'Backend and data',
    items: 'Ruby on Rails, Python, GraphQL, PostgreSQL, AWS, Flask, FastAPI, SQLAlchemy, Node.js, third-party API integrations',
  },
  { icon: 'compass', area: 'Going deeper', items: 'Agent architecture, evaluation, durable workflows' },
];

export const about = {
  lead: 'I’ve spent about nine years building software that makes things easier for the people who use it. Most recently I was the technical lead for an AI-assisted petition editor at Change.org, which helps people write more impactful petitions.',
  approach:
    'I care about the product as much as the code: what a user is trying to do, what happens when a step fails, and whether the result can be trusted.',
  skills,
  experience,
  education,
  personal:
    'I’m a California native who loves road trips and the beach. I also enjoy cooking, running, a good mat workout, and exploring New York with my dog, Percy, who is by my side for most adventures. I’m always learning something new and working on a project of my own.',
};
