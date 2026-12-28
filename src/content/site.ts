/** Site-wide copy and contact links. */
export const site = {
  name: 'Laura Mahoney',
  title: 'Senior Software Engineer, Applied AI & Product Engineering',
  description:
    'Laura Mahoney is a senior software engineer building full-stack products and applied AI systems.',
  statement: 'I build thoughtful, reliable software, from full-stack products to applied AI systems.',
  intro:
    'I’m a senior software engineer and Berkeley graduate with experience across fintech, proptech and public-interest technology.',
  facts: [
    { label: 'Most recently', value: 'Senior Software Engineer at Change.org' },
    { label: 'Before that', value: 'HomeLight and LendStreet' },
    { label: 'Building now', value: 'Meridian AI, a financial research assistant' },
  ],
  email: 'lauracamillemahoney@gmail.com',
  github: 'https://github.com/laura-mahoney',
  linkedin: 'https://www.linkedin.com/in/laura-mahoney/',
  year: 2026,
};

export const about = {
  paragraphs: [
    'I’ve spent about nine years shipping software people use. Most recently I led engineering on AI features at Change.org that help people write petitions. Before that I worked in property technology at HomeLight and in fintech at LendStreet.',
    'I care about the product as much as the code: what someone is trying to do, what happens when a step fails, and whether the result can be trusted.',
  ],
  experience: [
    {
      role: 'Senior Software Engineer, Starter Onboarding',
      company: 'Change.org',
      dates: 'September 2024 to December 2026',
      highlights: [
        'Led an AI-assisted petition editor from start to finish: wrote the product requirements and technical design, built prototypes for two rounds of user research and a pilot, and built the ideas we chose for production.',
        'Led Start a Recommended Petition, where people describe an issue and choose from three AI-generated options.',
        'Developed and evaluated prompts in LangSmith, and built the GraphQL integrations with the LLM service.',
        'Ran A/B tests on petition creation. In one, the winning version raised the share of petition starters who included a specific personal story from 21% to 30%.',
      ],
    },
    {
      role: 'Senior Full Stack Software Engineer',
      company: 'HomeLight',
      dates: 'February 2020 to November 2023, senior from July 2022',
      highlights: [
        'Worked with the consumer team to launch a client dashboard. Meetings scheduled from leads rose 14%, and the number of returning users doubled.',
        'Delivered the Move Safe certification, which added 20,000 agent sign-ups in two months.',
        'Led third-party API integrations that saved more than $100,000 a year.',
      ],
    },
    {
      role: 'Full Stack Software Engineer',
      company: 'LendStreet',
      dates: 'October 2017 to December 2019',
      highlights: [
        'Led projects on a small engineering team, working with business and product to increase loan originations by 30%.',
        'Rewrote a legacy monolith as microservices, using Angular and Ruby on Rails.',
        'Automated loan funding and improved security.',
      ],
    },
  ],
  education: [
    'Starting January 2027: Foundations of Large Language Models at Harvard Extension School, and Data Structures and Algorithms at UC Berkeley Extension.',
    'Software Engineering Fellowship, Hackbright Academy, 2017.',
    'B.A. in Architecture, University of California, Berkeley.',
  ],
  skills: [
    { area: 'Product engineering', items: 'React, TypeScript, Ruby on Rails, GraphQL' },
    { area: 'Applied AI', items: 'LLM integration in production, prompt evaluation with LangSmith' },
    { area: 'Backend and data (my own projects)', items: 'Python, Flask, FastAPI, PostgreSQL, SQLAlchemy' },
    { area: 'Going deeper', items: 'Agent architecture, evaluation, durable workflows' },
  ],
  personal:
    'Outside of work, I love cooking, running, the beach, a good mat workout, and exploring New York with my dog, Percy, who is by my side for most adventures. I also enjoy working on my own personal projects.',
};
