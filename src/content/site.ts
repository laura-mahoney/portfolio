/** Site-wide copy and contact links. DRAFT until Laura approves the wording. */
export const site = {
  name: 'Laura Mahoney',
  title: 'Senior Software Engineer, Applied AI & Product Engineering',
  description:
    'Laura Mahoney is a senior software engineer building full-stack products and applied AI systems.',
  statement: 'I build thoughtful, reliable software, from full-stack products to applied AI systems.',
  intro:
    'I’m a senior software engineer and Berkeley graduate with experience across fintech, proptech and public-interest technology. I enjoy building products end to end, and I’m deepening my work in Python, agentic AI, evaluation and reliable systems.',
  email: 'lauracamillemahoney@gmail.com',
  github: 'https://github.com/laura-mahoney',
  linkedin: 'https://www.linkedin.com/in/laura-mahoney/',
  year: 2026,
};

export const about = {
  paragraphs: [
    'I’ve spent about nine years shipping software people use. Most recently I led engineering on AI features at Change.org that help people write petitions. Before that I worked in property technology at HomeLight and in fintech at LendStreet.',
    'I care about the product as much as the code: what someone is trying to do, what happens when a step fails, and whether the result can be trusted.',
    'Now I’m going deeper on applied AI engineering, especially agent workflows whose steps can be checked, retried and approved by a person. Meridian is where I’m doing that work in Python.',
  ],
  experience: {
    role: 'Senior Software Engineer, Starter Onboarding',
    company: 'Change.org',
    dates: 'September 2024 to December 2026',
    highlights: [
      'Led engineering for an AI-assisted petition editor. I wrote the product requirements and technical design, built prototypes for two rounds of user research and a pilot, and implemented the concepts chosen for production.',
      'Led Start a Recommended Petition, where people describe an issue, choose from three AI-generated options and turn their choice into a draft.',
      'Developed and evaluated prompts in LangSmith, used traces to debug model behavior, and built the GraphQL integrations with the LLM service.',
      'Built a new homepage and ran A/B tests on petition creation. In one test, the winning version raised the share of petition starters who included a specific personal story from 21% to 30%.',
    ],
  },
  skills: [
    { area: 'Product engineering', items: 'React, TypeScript, Ruby on Rails, GraphQL' },
    { area: 'Applied AI', items: 'LLM integration in production, prompt evaluation with LangSmith' },
    { area: 'Going deeper', items: 'Python, agent architecture, evaluation, durable workflows' },
  ],
  personal:
    'Outside of work, I love cooking, running, the beach, a good mat workout, and exploring New York with my dog, Percy, who is by my side for most adventures. I also enjoy working on my own personal projects.',
};
