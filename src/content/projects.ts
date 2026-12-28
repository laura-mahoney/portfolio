import type { Project } from '../types/project';

/**
 * Every claim here was checked against the project's source on 2026-12-27.
 * Before changing one, check the code again and update docs/PROJECT_INVENTORY.md.
 */
export const projects: Project[] = [
  {
    slug: 'weather-wizard',
    name: 'Weather Wizard',
    category: 'Interactive weather app',
    summary:
      'A mood ring for the weather. A living sun and moon change color, mood and expression with the forecast, anywhere in the world.',
    status: 'available',
    statusLabel: 'Built in 2024, rebuilt in 2026',
    confirmedStack: ['React 18', 'JavaScript', 'Node.js', 'WebGL', 'Canvas', 'CSS animation', 'Anthropic API', 'Open-Meteo API'],
    ai: { api: 'Anthropic API', models: [{ name: 'Claude Haiku 5.5', use: 'the Wizard’s advice' }] },
    links: {
      source: 'https://github.com/laura-mahoney/weather-app',
      liveDemo: 'https://weatherwizard-msi5.onrender.com',
    },
    screenshots: [
      {
        src: '/images/projects/weather-wizard-honolulu.jpg',
        srcSmall: '/images/projects/weather-wizard-honolulu-800.jpg',
        width: 1280,
        height: 800,
        alt: 'Weather Wizard showing Honolulu at night: a moon shaped like a mood ring, swirling purple and blue in a silver setting, sleeps under the stars and reads 71 degrees, clear sky. A row of saved places shows a small sun or moon for Honolulu, San Francisco, Dubai, Tokyo and Paris. Dark glass cards hold the search, a question box for the Wizard and a slider for the next 12 hours.',
        caption: 'Live weather for Honolulu, Hawaii, on a clear night in December 2026. Each saved place gets its own small sun or moon: it’s sunny in Dubai and raining in Paris.',
      },
      {
        src: '/images/projects/weather-wizard-sydney.jpg',
        srcSmall: '/images/projects/weather-wizard-sydney-800.jpg',
        width: 1280,
        height: 800,
        alt: 'The same page for Sydney, Australia, in daylight: a smiling sun shaped like a mood ring, swirling gold and orange in a silver setting, reads 77 degrees, clear sky. Frosted cards hold the search, a question box for the Wizard and a slider for the next 12 hours.',
        caption: 'Live weather for Sydney, Australia. In daylight, the sky turns light blue and the stone turns gold and orange.',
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
        { title: 'Open-Meteo', detail: 'Sends the forecast straight to the browser', state: 'built' },
        { title: 'Forecast', detail: 'Sorts weather codes into eight kinds of weather', state: 'built' },
        { title: 'Scene', detail: 'Sets the sky, stone and expression to match', state: 'built' },
      ],
    },
    caseStudy: {
      problem:
        'Most weather apps give you numbers, and few people feel anything about a forecast. My first version was worse: it asked for a latitude and longitude, which nobody knows. For the rebuild, I wanted the weather to feel like a mood ring from the 90s: something that changes color with the sky, so you sense the answer before you read a single number.',
      contribution:
        'I led the concept, design direction and product decisions, and built the new version with Claude Code. The 2024 original was my own small React project. The weather comes from Open-Meteo, and the Wizard’s answers come from Claude Haiku 5.5.',
      architecture:
        'The page gets places and hourly forecasts straight from Open-Meteo. Each reading becomes one of eight kinds of weather, by day or night, and that sets the sky, the stone’s colors, the rain and the lightning. The temperature nudges the stone warmer or cooler and helps choose the Wizard’s expression. A small WebGL shader draws the swirling stone, a canvas draws the rain, snow, stars and lightning, and the rest is CSS. When you ask the Wizard a question, a small Node server checks the forecast and sends both to Claude Haiku 5.5 through the Anthropic API, so the AI key never reaches the browser.',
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
          choice:
            'The stone and its glow follow the sky: gold and orange on a clear day, blue and violet at night, darker in a storm. The stone also warms where you touch it.',
          alternative: 'Color it by temperature alone, as an earlier version of the rebuild did.',
          tradeoff:
            'The colors now make sense at a glance, but temperature is subtler. A mild clear day and a hot one look alike, so the number is always written out.',
        },
        {
          title: 'Search by place first',
          choice: 'Suggest cities and ZIP codes as you type, and keep coordinates one small link away.',
          alternative: 'Keep the original latitude and longitude boxes.',
          tradeoff:
            'Names are easier but ambiguous. Each suggestion shows its state and country, and typing “Portland, OR” narrows the list.',
        },
        {
          title: 'Get weather in the browser, and keep the AI key on a server',
          choice: 'Ask Open-Meteo directly, which needs no key, and send only the Wizard’s questions and map lookups through Node.',
          alternative: 'Send everything through the server, as the rebuild first did.',
          tradeoff:
            'Open-Meteo’s free limit counts by internet address, and apps on the same host can share one, so asking from each visitor’s browser is safer. In return, the server can’t trust the forecast it receives, so it checks every reading.',
        },
      ],
      excerpt: {
        file: 'server/api.js',
        code: `readings: readings.map(([time, temp, feelsLike, code, wind, rainChance]) => ({
  time,
  temp,
  feelsLike,
  description: WEATHER[code]?.[1] ?? 'cloudy',
  wind,
  rainChance,
})),`,
        note: 'The forecast comes from the visitor’s browser, so the server accepts only numbers in a sensible range and writes the descriptions itself. That way, nobody can hide instructions for the model in the readings.',
      },
      evidence: [
        'In December 2026 I looked up Honolulu, Sydney and Fairbanks on the live site, previewed later hours with the keyboard, and switched to Celsius.',
        'The live server rejected a latitude of 120, and a forecast with text where a number belongs, each with a clear message.',
        'The production build succeeds, passes linting, and contains neither the AI key nor the preview tools.',
      ],
      limitations: [
        'There are no automated tests, and I haven’t yet watched people use it or tested it with a screen reader.',
        'I haven’t measured how good the Wizard’s advice is.',
        'The Wizard answers up to 10 questions an hour for each visitor and 200 a day in total. The counts reset when the server restarts.',
        'Saved places stay in one browser.',
      ],
      nextSteps: [
        'Watch five people use it, then fix the first thing that trips them up.',
        'Add tests for the place search and forecast.',
        'Check the Wizard’s advice against a set of sample forecasts and questions.',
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
    confirmedStack: ['Python', 'FastAPI', 'WebSockets', 'Jinja2', 'JavaScript', 'OpenAI API'],
    ai: {
      api: 'OpenAI API',
      models: [
        { name: 'GPT-6 Luna', use: 'chat' },
        { name: 'GPT Image 2.6 Flare', use: 'pictures' },
      ],
    },
    links: {
      source: 'https://github.com/laura-mahoney/daffodil-chatbot',
      liveDemo: 'https://daffodil-chatbot.onrender.com',
    },
    screenshots: [
      {
        src: '/images/projects/daffodil-welcome.jpg',
        srcSmall: '/images/projects/daffodil-welcome-800.jpg',
        width: 1280,
        height: 800,
        alt: 'Daffodil’s welcome page, in soft greens with a drawing of pink flowers. It asks “What are you growing?” above four starter questions and a text box.',
        caption: 'The redesigned app, live in December 2026. Starter questions and tips help people ask something Daffodil can answer well.',
      },
      {
        src: '/images/projects/daffodil-images.jpg',
        srcSmall: '/images/projects/daffodil-images-800.jpg',
        width: 1280,
        height: 800,
        alt: 'Daffodil’s image page, titled “Picture your garden”, with four ideas to start from and a box to describe an image.',
        caption: 'The separate image page, which generates a picture from a text prompt.',
      },
      {
        src: '/images/projects/daffodil-chat.jpg',
        srcSmall: '/images/projects/daffodil-chat-800.jpg',
        width: 1600,
        height: 810,
        alt: 'The first Daffodil chat page. Someone asks how to take care of roses and gets one long block of text covering planting, watering, feeding and pruning.',
        caption: 'Where it started, in May 2024. Look closely at the reply and you can see split words such as “R oses”, a bug I’ve since fixed.',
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
        'I built the application: the FastAPI routes, the WebSocket streaming, the prompt, the chat and image pages, and the deployment setup. The language and image models, GPT-6 Luna and GPT Image 2.6 Flare, are OpenAI’s.',
      architecture:
        'FastAPI serves the page from a Jinja2 template. The browser opens a WebSocket, and the server passes the conversation to GPT-6 Luna through the OpenAI API and forwards each piece of the reply as it arrives. A separate page sends a text prompt to GPT Image 2.6 Flare and shows the picture it returns.',
      decisions: [
        {
          title: 'Stream replies over a WebSocket',
          choice: 'Send text to the browser as the model produces it.',
          alternative: 'Submit a form and wait for the whole answer, as an earlier version did.',
          tradeoff:
            'Streaming feels faster, but the browser has to reassemble the text. My first version trimmed each piece and guessed where spaces belonged, which split words, as in the 2024 screenshot. Now each piece is added unchanged.',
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
        'The first two screenshots show the live app in December 2026.',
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
    summary: 'A shift log for shelter dogs. Volunteers record how each dog did, and the next crew sees its notes, skills and friends.',
    status: 'available',
    statusLabel: 'Built in 2017, rebuilt in 2026',
    confirmedStack: ['Python', 'Flask', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'JavaScript', 'D3', 'pytest'],
    links: {
      source: 'https://github.com/laura-mahoney/The-Barn/tree/redesign',
      liveDemo: 'https://the-barn-w17i.onrender.com',
    },
    screenshots: [
      {
        src: '/images/projects/pupdates-barn.jpg',
        srcSmall: '/images/projects/pupdates-barn-800.jpg',
        width: 1280,
        height: 799,
        alt: 'The Pupdates home page in light blue and white: a welcome with the latest shift notes, a form to start a shift, and a row of dog photos.',
        caption: 'The live demo, with a made-up crew. Volunteers read the latest notes before they start their own shift.',
      },
      {
        src: '/images/projects/pupdates-dog.jpg',
        srcSmall: '/images/projects/pupdates-dog-800.jpg',
        width: 1280,
        height: 800,
        alt: 'Lolo’s page: her photo, age and kennel, a timeline of pupdates, and bars showing her average score for each command.',
        caption: 'Each dog has a page with its history, playmates and training progress.',
      },
      {
        src: '/images/projects/pupdates-friends.jpg',
        srcSmall: '/images/projects/pupdates-friends-800.jpg',
        width: 1280,
        height: 800,
        alt: 'A map titled “Who plays with whom”: round photos of the dogs, joined by lines.',
        caption: 'The friendship map. Thicker lines mean two dogs have played together on more shifts.',
      },
    ],
    diagram: {
      kind: 'schema',
      caption: 'Eight of the fourteen tables, drawn from the SQLAlchemy models. Each arrow is a foreign key.',
      tables: [
        { name: 'shift', purpose: 'One visit to the barn: when, and for how long', references: [] },
        {
          name: 'shift_crew',
          purpose: 'Who worked a shift, and who led it',
          references: [['shift_id', 'shift'], ['crew_id', 'barncrew']],
        },
        { name: 'dog', purpose: 'Name, breed, birth date and photo', references: [] },
        {
          name: 'kennel_stay',
          purpose: 'Where a dog lived, from one day to another',
          references: [['dog_id', 'dog'], ['kennel_id', 'kennel']],
        },
        {
          name: 'dog_pupdate',
          purpose: 'How one dog did on one shift',
          references: [['shift_id', 'shift'], ['dog_id', 'dog']],
        },
        { name: 'command', purpose: 'Something a dog can learn, such as sit or stay', references: [] },
        {
          name: 'command_score',
          purpose: 'One score, from 1 to 5, for one command',
          references: [['pupdate_id', 'dog_pupdate'], ['command_id', 'command']],
        },
        {
          name: 'dog_pupdate_playmate',
          purpose: 'Who the dog played with',
          references: [['pupdate_id, dog_id', 'dog_pupdate'], ['playmate_id', 'dog']],
        },
      ],
    },
    caseStudy: {
      problem:
        'Shelter volunteers work in shifts, so whoever arrives next needs to know how each dog is doing: what it practiced, who it played with and anything to watch for. Pupdates keeps those notes in one place, organized by shift and by dog.',
      contribution:
        'I built the original by myself in 2017: the data model, the Flask server, the pages and the charts. In 2026 I came back to it with Claude Code to redesign it, rebuild the data model, and add migrations and tests.',
      architecture:
        'Flask handles the pages and SQLAlchemy talks to the database. When a volunteer saves a dog’s pupdate, the notes, activities, scores and playmates are written in one transaction, so a failure can’t leave half a report. A dog’s page turns that history into averages and trend lines, and the friendship map is worked out from who played together. The app is built for PostgreSQL. The public demo can’t save anything, so it runs on a small SQLite file instead.',
      decisions: [
        {
          title: 'A data modeling mistake: scores in one string',
          choice: 'In 2017 I joined seven training scores into one string and read them back by position. I replaced that with one row per command, scored from 1 to 5.',
          alternative: 'Keep one column per command, which the first version also had.',
          tradeoff:
            'Showing a dog’s skills now means joining more rows. In return, the database rejects a score outside 1 to 5, a command that wasn’t practiced can’t lower an average, and a new command is a new row instead of a schema change.',
        },
        {
          title: 'Let the database enforce the rules',
          choice: 'Use keys, checks and unique indexes: one pupdate per dog per shift, one current kennel per dog, one lead per shift, and no dog as its own playmate.',
          alternative: 'Check these only in the Flask code.',
          tradeoff:
            'The schema is harder to read at first, and changing a rule takes a migration. But two people saving at once, or a bug in a form, can’t store something impossible.',
        },
        {
          title: 'Move the 2017 data instead of starting over',
          choice: 'Write migrations that carry the original database into the new tables.',
          alternative: 'Reset the database and load new sample data.',
          tradeoff:
            'It took more work, including deciding what to do when a dog had two reports for one shift. A test now loads the 2017 data, runs every migration and checks that the notes survive.',
        },
      ],
      excerpt: {
        file: 'model.py',
        code: `class CommandScore(db.Model):
    """How well a dog did one command. A command that wasn't practiced has no row."""

    __table_args__ = (CheckConstraint("score BETWEEN 1 AND 5", name="score"),)

    pupdate_id = db.Column(db.ForeignKey("dog_pupdate.pupdate_id"), primary_key=True)
    command_id = db.Column(db.ForeignKey("command.command_id"), primary_key=True, index=True)
    score = db.Column(db.Integer, nullable=False)`,
        note: 'The table that replaced the string of scores, shortened. Its two-part key allows one score per command in each pupdate.',
      },
      evidence: [
        'On December 28, 2026, all 73 tests passed on SQLite. They cover the database rules, the migrations and the main pages.',
        'The tests include two people trying to save the same dog’s pupdate. The second gets a message instead of overwriting the first.',
        'I opened the live demo’s main pages the same day, and each one loaded.',
      ],
      limitations: [
        'The public demo is read-only. You can try the forms, but nothing is saved.',
        'The test run above used SQLite, not PostgreSQL.',
        'Average scores are calculated in Python, which suits a small barn but not years of history.',
      ],
      nextSteps: ['Run the tests on PostgreSQL as well.', 'Calculate average scores in SQL.'],
    },
  },
  {
    slug: 'meridian',
    name: 'Meridian AI',
    category: 'Agentic financial research',
    summary:
      'A financial research assistant designed so that every figure in a report traces back to a public filing, and nothing is final until a person approves it.',
    status: 'in-development',
    statusLabel: 'In development',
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
];

/** Shown last on the home page, with its diagram of what's built and planned. */
export const currentProject = projects.find((p) => p.status === 'in-development')!;
export const finishedProjects = projects.filter((p) => p !== currentProject);
export const findProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
