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
  experience: {
    role: 'Senior Software Engineer, Starter Onboarding',
    company: 'Change.org',
    dates: 'September 2024 to December 2026',
    highlights: [
      'Led engineering for an AI-assisted petition editor, from product requirements and prototypes to production.',
      'Led Start a Recommended Petition, where people describe an issue and choose from three AI-generated options.',
      'Developed and evaluated prompts in LangSmith, and built the GraphQL integrations with the LLM service.',
      'Ran A/B tests on petition creation. In one, the winning version raised the share of petition starters who included a specific personal story from 21% to 30%.',
    ],
  },
  skills: [
    { area: 'Product engineering', items: 'React, TypeScript, Ruby on Rails, GraphQL' },
    { area: 'Applied AI', items: 'LLM integration in production, prompt evaluation with LangSmith' },
    { area: 'Backend and data (my own projects)', items: 'Python, Flask, FastAPI, PostgreSQL, SQLAlchemy' },
    { area: 'Going deeper', items: 'Agent architecture, evaluation, durable workflows' },
  ],
  personal:
    'Outside of work, I love cooking, running, the beach, a good mat workout, and exploring New York with my dog, Percy, who is by my side for most adventures. I also enjoy working on my own personal projects.',
};
