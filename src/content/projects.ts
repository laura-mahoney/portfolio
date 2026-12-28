import type { Project } from '../types/project';

/**
 * Every claim here was checked against the project's source on 2026-12-27.
 * Before changing one, check the code again and update docs/PROJECT_INVENTORY.md.
 */
export const projects: Project[] = [
  {
    slug: 'meridian',
    name: 'Meridian AI',
    category: 'Agentic financial research',
    summary:
      'A financial research assistant designed so that every figure in a report traces back to a public filing, and nothing is final until a person approves it.',
    status: 'in-development',
    statusLabel: 'In development',
    featured: true,
    confirmedStack: ['Python 3.13', 'Pydantic', 'pytest', 'mypy (strict)', 'Ruff', 'uv'],
    plannedStack: ['SEC EDGAR data', 'LLM tool calling', 'SQLite', 'LangSmith', 'FastAPI', 'React'],
    diagram: {
      kind: 'flow',
      caption: 'Meridian’s research workflow. Only the solid steps exist in the code today.',
      steps: [
        { title: 'Typed evidence', detail: 'Validates each financial fact and its source', state: 'built' },
        { title: 'Command line', detail: 'Loads facts and pairs them by fiscal year', state: 'built' },
        { title: 'Calculation', detail: 'Works out operating margin in exact decimals', state: 'planned' },
        { title: 'Agent loop', detail: 'A model picks tools; code runs and limits them', state: 'planned' },
        { title: 'Durable runs', detail: 'Retries failures and resumes after a restart', state: 'planned' },
        { title: 'Human approval', detail: 'A person signs off on the cited draft', state: 'planned' },
      ],
    },
    caseStudy: {
      problem:
        'Researching a public company means finding figures in long filings, matching fiscal years and checking the arithmetic. A general AI assistant can write a convincing summary, but one invented number or mismatched year makes it useless. Meridian starts with a single question: how has Microsoft’s operating margin changed over its last three completed fiscal years?',
      contribution:
        'I own the product scope, the milestones and the engineering decisions. I use Claude Code as a collaborator for scaffolding, and I’m writing the core logic myself, starting with the margin calculation and its rounding policy. Later that includes fact selection, retries and state transitions.',
      architecture:
        'The model will choose which tools to use, and ordinary application code will run them, check the results and enforce limits. The model never does the arithmetic. What exists today is the foundation: immutable data models that validate each fact, and a command-line tool that pairs revenue with operating income and refuses to guess when a fact is missing or duplicated.',
      decisions: [
        {
          title: 'Reject floating-point money',
          choice: 'Monetary values must arrive as text, integers or decimals. A float raises an error.',
          alternative: 'Accept floats and convert them on the way in.',
          tradeoff:
            'Callers have to parse numbers more carefully. In return, a value that has already lost precision can’t slip into a report.',
        },
        {
          title: 'Treat all incoming data as untrusted',
          choice:
            'Unknown fields, unsupported metrics and impossible dates are rejected, and records can’t be changed once created.',
          alternative: 'Ignore unexpected fields and handle problems later.',
          tradeoff:
            'Supporting a new metric takes a deliberate code change. That is the point: neither a model nor a data feed can add one.',
        },
        {
          title: 'Write the agent loop before using a framework',
          choice: 'Build a small, bounded loop directly, then rebuild it in LangGraph and compare the two.',
          alternative: 'Start with LangGraph.',
          tradeoff:
            'It’s slower to a first demo, but I’ll know what a framework is handling before I depend on it. This part is planned.',
        },
      ],
      evidence: [
        'On December 27, 2026, 14 tests passed. Another 7 are acceptance tests for the margin calculation, marked as expected failures until I write it.',
        'Strict type checking and linting pass with no issues.',
        'All tests use invented sample data, labeled as synthetic. No AI model or live SEC data has been connected yet.',
      ],
      limitations: [
        'It can’t answer a research question yet.',
        'It’s a research aid. It won’t recommend investments or place trades.',
      ],
      nextSteps: [
        'Write the operating margin calculation and record the rounding policy.',
        'Fetch annual figures from SEC filings through a read-only tool.',
        'Build the bounded agent loop and test it against scripted model responses.',
      ],
    },
  },
  {
    slug: 'weather-wizard',
    name: 'Weather Wizard',
    category: 'Interactive weather app',
    summary:
      'A mood ring for the weather. A living sun and moon change color, mood and expression with the forecast, anywhere in the world.',
    status: 'in-development',
    statusLabel: 'Built in 2024, rebuilt in 2026',
    featured: false,
    confirmedStack: ['React 18', 'JavaScript', 'Node.js', 'WebGL', 'Canvas', 'CSS animation', 'OpenWeather API'],
    links: { source: 'https://github.com/laura-mahoney/weather-app' },
    screenshots: [
      {
        src: '/images/projects/weather-wizard-sydney.jpg',
        srcSmall: '/images/projects/weather-wizard-sydney-800.jpg',
        width: 1280,
        height: 800,
        alt: 'Weather Wizard showing Sydney, Australia: a sun shaped like a mood ring, swirling pink, gold and green in a silver setting, wears sunglasses and reads 86 degrees, clear sky. A slider below previews the next 12 hours.',
        caption: 'Live weather for Sydney, Australia, in December 2026.',
      },
      {
        src: '/images/projects/weather-wizard-fairbanks.jpg',
        srcSmall: '/images/projects/weather-wizard-fairbanks-800.jpg',
        width: 1280,
        height: 800,
        alt: 'The same page for Fairbanks, Alaska, at night: the mood ring moon has turned violet and pink, its cheeks are blue, and it reads minus 15 degrees.',
        caption: 'Live weather for Fairbanks, Alaska, minutes earlier. At 15 below zero, the stone turns violet and the moon’s cheeks turn blue.',
      },
      {
        src: '/images/projects/weather-wizard-2024.jpg',
        srcSmall: '/images/projects/weather-wizard-2024-800.jpg',
        width: 1280,
        height: 799,
        alt: 'The first Weather Wizard: a glowing purple panel that asks for a latitude and longitude, with plain text results.',
        caption: 'Where it started: the 2024 version, which asked for a latitude and longitude. Shown with sample data and its temperature label corrected.',
      },
    ],
    diagram: {
      kind: 'flow',
      caption: 'One lookup, from a city name to a living sky.',
      steps: [
        { title: 'Place search', detail: 'Takes a city, a ZIP code or your location', state: 'built' },
        { title: 'Node server', detail: 'Calls OpenWeather and keeps the key private', state: 'built' },
        { title: 'Forecast', detail: 'Sorts weather codes into eight kinds of weather', state: 'built' },
        { title: 'Scene', detail: 'Sets the sky, stone and expression to match', state: 'built' },
      ],
    },
    caseStudy: {
      problem:
        'Most weather apps give you numbers, and few people feel anything about a forecast. My first version was worse: it asked for a latitude and longitude, which nobody knows. For the rebuild, I wanted the weather to feel like a mood ring from the 90s: something that changes color with the temperature, so you sense the answer before you read a single number.',
      contribution:
        'I led the concept, design direction and product decisions, and built the new version with Claude Code. The 2024 original was my own small React project. The weather data comes from OpenWeather.',
      architecture:
        'The page asks a small Node server for places and forecasts, and the server talks to OpenWeather. Each forecast reading becomes one of eight kinds of weather, by day or night. That one value sets the sky, clouds, rain and lightning, while the temperature sets the mood ring’s color and both shape the Wizard’s expression. A small WebGL shader draws the swirling stone, a canvas draws the rain, snow, stars and lightning, and the rest is CSS.',
      decisions: [
        {
          title: 'Let one character carry the forecast',
          choice: 'Show the time of day, weather, temperature and personality through a single sun or moon.',
          alternative: 'Use a dashboard of icons, charts and cards.',
          tradeoff:
            'You get the feeling of the weather right away, but there’s less room for detail. The exact numbers and the next 12 hours sit on and below it.',
        },
        {
          title: 'Make the sun and moon a mood ring',
          choice: 'The stone and its glow follow the temperature, from violet when it’s freezing through green to red when it’s hot. The stone also warms where you touch it. The sky, clouds and rain show the weather.',
          alternative: 'Use one color theme for each kind of weather.',
          tradeoff:
            'A cold sunny day and a hot one look different, but like a real mood ring, you have to learn what the colors mean. The temperature is always written out too.',
        },
        {
          title: 'Search by place first',
          choice: 'Ask for a city or ZIP code, and keep coordinates one small link away.',
          alternative: 'Keep the original latitude and longitude boxes.',
          tradeoff:
            'Names are easier but ambiguous. The search tries US states first, because the weather service reads “Berkeley, CA” as Canada, and asks which place you meant when several match.',
        },
        {
          title: 'Put a server between the page and the data',
          choice: 'Send every request through a small Node server that holds the keys.',
          alternative: 'Call the weather service from the browser, as the first version did.',
          tradeoff: 'Keys stay out of the browser, but the app now needs a host that can run Node.',
        },
      ],
      excerpt: {
        file: 'src/hooks/useWeather.jsx',
        code: `const getWeather = useCallback(async (place) => {
  const request = ++latestRequest.current;
  try {
    const data = await api('weather', {
      params: { lat: place.latitude, lon: place.longitude },
    });
    if (request !== latestRequest.current) return;`,
        note: 'Each lookup gets a number, and only the latest one may update the page. A slow answer for an earlier city can’t replace a newer one.',
      },
      evidence: [
        'In December 2026 I looked up Portland, Rio de Janeiro, Fairbanks and Sydney with live data, previewed later hours with the keyboard, and switched between Fahrenheit and Celsius.',
        'The server returned no matches for a made-up city, and rejected a latitude of 120 with a clear message.',
        'The production build succeeds, passes linting, and contains neither the weather key nor the preview tools.',
      ],
      limitations: [
        'It isn’t online yet.',
        'Ask the Wizard, which answers questions about your plans, shows labeled sample answers until its AI key is connected.',
        'There are no automated tests, and I haven’t yet watched people use it or tested it with a screen reader.',
        'Saved places stay in one browser.',
      ],
      nextSteps: [
        'Connect Ask the Wizard, set usage limits and put the app online.',
        'Watch five people use it, then fix the first thing that trips them up.',
        'Add tests for the place search and forecast.',
        'Suggest the best time to go for a run or a walk.',
      ],
    },
  },
  {
    slug: 'daffodil',
    name: 'Daffodil',
    category: 'AI-assisted gardening',
    summary: 'A gardening chatbot that streams plant-care answers as they’re written.',
    status: 'available',
    statusLabel: 'Built in 2024, updated in 2026',
    featured: false,
    confirmedStack: ['Python', 'FastAPI', 'WebSockets', 'OpenAI API', 'Jinja2', 'Bootstrap'],
    links: {
      source: 'https://github.com/laura-mahoney/daffodil-chatbot',
      liveDemo: 'https://daffodil-chatbot-1.onrender.com',
    },
    screenshots: [
      {
        src: '/images/projects/daffodil-chat.jpg',
        srcSmall: '/images/projects/daffodil-chat-800.jpg',
        width: 1600,
        height: 810,
        alt: 'Daffodil’s chat page. Someone asks how to take care of roses and gets a long answer covering planting, watering, feeding and pruning.',
        caption: 'The first version, in May 2024. Look closely at the reply and you can see split words such as “R oses”, a bug I’ve since fixed.',
      },
      {
        src: '/images/projects/daffodil-image.jpg',
        srcSmall: '/images/projects/daffodil-image-800.jpg',
        width: 1600,
        height: 813,
        alt: 'Daffodil’s image page showing a generated picture of a pink flower.',
        caption: 'The separate image page in May 2024, which generates a picture from a text prompt.',
      },
    ],
    cardCrops: [
      {
        src: '/images/projects/daffodil-card-chat.jpg',
        width: 860,
        height: 364,
        alt: 'Daffodil’s chat page. Someone says hello, then asks how to take care of roses.',
      },
      {
        src: '/images/projects/daffodil-card-flower.jpg',
        width: 281,
        height: 281,
        alt: 'A pink flower generated by Daffodil.',
      },
    ],
    diagram: {
      kind: 'flow',
      caption: 'One chat message, from the browser to the model and back.',
      steps: [
        { title: 'Chat page', detail: 'Sends the question over a WebSocket', state: 'built' },
        { title: 'FastAPI', detail: 'Checks the limits and adds the conversation so far', state: 'built' },
        { title: 'OpenAI', detail: 'Answers under a plant-care system prompt', state: 'built' },
        { title: 'Stream', detail: 'Forwards each piece of text as it arrives', state: 'built' },
      ],
    },
    caseStudy: {
      problem:
        'Plant-care questions tend to come with follow-ups. Daffodil gives them a chat of their own, with a model instructed to stick to plants, herbs and flowers and to give clear steps.',
      contribution:
        'I built the application: the FastAPI routes, the WebSocket streaming, the prompt, the chat and image pages, and the deployment setup. The language and image models are OpenAI’s.',
      architecture:
        'FastAPI serves the page from a Jinja2 template. The browser opens a WebSocket, and the server passes the conversation to OpenAI and forwards each piece of the reply as it arrives. A separate page takes a text prompt and returns a generated image.',
      decisions: [
        {
          title: 'Stream replies over a WebSocket',
          choice: 'Send text to the browser as the model produces it.',
          alternative: 'Submit a form and wait for the whole answer, as an earlier version did.',
          tradeoff:
            'Streaming feels faster, but the browser has to reassemble the text. My first version trimmed each piece and guessed where spaces belonged, which split words, as in the screenshot. Now each piece is added unchanged.',
        },
        {
          title: 'Give each visitor a private conversation',
          choice: 'Keep the history with each visitor’s connection, in memory.',
          alternative: 'Save conversations in a database, tied to a session or an account.',
          tradeoff:
            'My first version kept one list on the server, so every visitor shared it. Now nobody sees anyone else’s chat and the app doesn’t save it, but if the connection drops, Daffodil forgets the conversation. The page says so when that happens.',
        },
        {
          title: 'Render pages on the server',
          choice: 'Use Jinja2 templates with a little plain JavaScript.',
          alternative: 'Build a separate React frontend.',
          tradeoff: 'There’s one small app to run and no build step, but chat state lives in hand-written page code.',
        },
      ],
      excerpt: {
        file: 'main.py',
        code: `async for chunk in stream:
    text = chunk.choices[0].delta.content if chunk.choices else None
    if text:
        reply += text
        await websocket.send_json({"type": "delta", "text": text})`,
        note: 'The streaming loop. Each piece goes to the browser untouched, and the finished reply joins the history sent with the next question.',
      },
      evidence: [
        'The app is live, and anyone can try it.',
        'Automated tests cover private conversations, exact spacing, error messages and usage limits, using a stand-in for OpenAI.',
        'The screenshots show the first version, from May 2024.',
      ],
      limitations: [
        'Conversations aren’t saved, so reloading the page starts a new one.',
        'All visitors share a daily limit, so a busy day could use it up for everyone.',
        'Usage counts live in memory, so a restart resets them.',
        'The tests don’t check the quality of the plant advice.',
      ],
      nextSteps: [
        'Keep usage counts somewhere that survives a restart.',
        'Check answers against a set of common plant-care questions.',
      ],
    },
  },
  {
    slug: 'pupdates-at-the-barn',
    name: 'Pupdates at The Barn',
    category: 'Animal shelter operations',
    summary: 'A shelter app where volunteers log each dog’s shift: notes, activities, training and playmates. It runs on a PostgreSQL database I designed.',
    status: 'archived',
    statusLabel: 'Built in 2017, updated in 2024',
    featured: false,
    confirmedStack: ['Python', 'Flask', 'PostgreSQL', 'SQLAlchemy', 'Jinja2', 'jQuery', 'Chart.js', 'D3'],
    links: { source: 'https://github.com/laura-mahoney/The-Barn' },
    diagram: {
      kind: 'schema',
      caption: 'Eight of the twelve tables, drawn from the SQLAlchemy models. Each arrow is a foreign key.',
      tables: [
        { name: 'dog', purpose: 'Breed, age, intake date and photo', references: [['kennel_id', 'kennel']] },
        { name: 'shift', purpose: 'Date, length and general notes', references: [] },
        { name: 'barncrew', purpose: 'Volunteers and staff', references: [['pos_code', 'positions']] },
        {
          name: 'dogshift',
          purpose: 'One dog’s notes for one shift',
          references: [['shift_id', 'shift'], ['dog_id', 'dog']],
        },
        {
          name: 'barncrewshift',
          purpose: 'Who worked a shift, and with whom',
          references: [['shift_id', 'shift'], ['crew_id', 'barncrew'], ['support_id', 'barncrew']],
        },
        {
          name: 'dogplaymates',
          purpose: 'Up to two playmates per dog',
          references: [['shift_id', 'shift'], ['dog_id', 'dog'], ['play_mate1', 'dog'], ['play_mate2', 'dog']],
        },
        {
          name: 'dogshiftactivities',
          purpose: 'Links a dog’s shift to its activities',
          references: [['dogshift_id', 'dogshift'], ['activity_id', 'activities']],
        },
        {
          name: 'dogshiftcommands',
          purpose: 'Links a dog’s shift to its training scores',
          references: [['dogshift_id', 'dogshift'], ['commands_id', 'commands']],
        },
      ],
    },
    cardSteps: [
      { title: 'Shift', detail: 'Who worked, and when', state: 'built' },
      { title: 'Dog’s shift', detail: 'Notes, activities and training scores', state: 'built' },
      { title: 'Dog’s profile', detail: 'Average scores and a playmate graph', state: 'built' },
    ],
    caseStudy: {
      problem:
        'Shelter volunteers work in shifts, so whoever arrives next needs to know how each dog is doing: what it practiced, who it played with and anything to watch for. Pupdates keeps those handover notes in one place, organized by shift and by dog.',
      contribution:
        'I built the whole application by myself in 2017: the data model, the Flask server, the templates and the charts. In 2024 I came back to it to update its dependencies and parts of the sign-in and database setup.',
      architecture:
        'Flask handles the pages and PostgreSQL stores the records through SQLAlchemy. When a volunteer submits a dog’s report, the page sends it in the background and the server writes the notes, activities, training scores and playmates. A dog’s profile then turns that history into a training chart and a graph of its playmates.',
      decisions: [
        {
          title: 'Organize everything around the shift',
          choice: 'Give each dog its own record for each shift, and attach activities and training to that record.',
          alternative: 'Keep the latest notes on the dog itself.',
          tradeoff:
            'History is preserved and easy to query, but one report touches six tables. The route saves in three separate commits, so a failure partway leaves a partial report. It should be a single transaction.',
        },
        {
          title: 'A data modeling mistake: scores in one string',
          choice: 'I joined seven training scores into a string and read them back by position for the chart.',
          alternative: 'Average the numeric score columns, which were already in the database.',
          tradeoff:
            'It made the first chart quick to build. But the same scores live in two places, PostgreSQL can’t check or average the string, and adding a command changes what each position means. Today I’d store one row per command with a numeric score, have the database enforce the 1 to 5 range, and average it in SQL.',
        },
        {
          title: 'Limit playmates to two columns',
          choice: 'Store two optional playmates on each record.',
          alternative: 'Use one row per pair of dogs.',
          tradeoff: 'The form and query stay simple, but a third playmate needs a second record.',
        },
      ],
      excerpt: {
        file: 'model.py',
        code: `class Dogshift(db.Model):
    dogshift_id = db.Column(db.Integer, autoincrement=True, primary_key=True, nullable=False)
    shift_id = db.Column(db.Integer, db.ForeignKey("shift.shift_id"), nullable=False)
    dog_id = db.Column(db.Integer, db.ForeignKey("dog.dog_id"), nullable=False)
    notes = db.Column(db.String(3000), nullable=False)`,
        note: 'The record at the center of the design, shortened. The database guarantees every note belongs to a real dog and a real shift.',
      },
      evidence: [
        'The schema above comes directly from the current models.',
        'I reviewed the source again in December 2026 but haven’t restored the app yet, so there are no screenshots here.',
      ],
      limitations: [
        'The original Heroku deployment is offline.',
        'There are no automated tests.',
        'The route behind the charts needs a fix to run on Python 3.',
      ],
      nextSteps: [
        'Get it running again with fictional sample data and a one-command setup.',
        'Save each report in a single transaction, and test that a failure leaves nothing behind.',
        'Fix the charts route and add real screenshots.',
      ],
    },
  },
];

export const featuredProject = projects.find((p) => p.featured)!;
export const otherProjects = projects.filter((p) => !p.featured);
export const findProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
