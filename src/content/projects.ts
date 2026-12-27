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
    slug: 'daffodil',
    name: 'Daffodil',
    category: 'AI-assisted gardening',
    summary: 'A gardening chatbot that streams plant-care answers as they’re written.',
    status: 'archived',
    statusLabel: 'Built in 2024',
    featured: false,
    confirmedStack: ['Python', 'FastAPI', 'WebSockets', 'OpenAI API', 'Jinja2', 'Bootstrap'],
    links: { source: 'https://github.com/laura-mahoney/daffodil-chatbot' },
    screenshots: [
      {
        src: '/images/projects/daffodil-chat.jpg',
        srcSmall: '/images/projects/daffodil-chat-800.jpg',
        width: 1600,
        height: 810,
        alt: 'Daffodil’s chat page. Someone asks how to take care of roses and gets a long answer covering planting, watering, feeding and pruning.',
        caption: 'The running app in May 2024. Look closely at the reply and you can see split words such as “R oses”, explained below.',
      },
      {
        src: '/images/projects/daffodil-image.jpg',
        srcSmall: '/images/projects/daffodil-image-800.jpg',
        width: 1600,
        height: 813,
        alt: 'Daffodil’s image page showing a generated picture of a pink flower.',
        caption: 'The separate image page, which generates a picture from a text prompt.',
      },
    ],
    diagram: {
      kind: 'flow',
      caption: 'One chat message, from the browser to the model and back.',
      steps: [
        { title: 'Chat page', detail: 'Sends the question over a WebSocket', state: 'built' },
        { title: 'FastAPI', detail: 'Adds it to the conversation history', state: 'built' },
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
          alternative: 'Submit a form and wait for the whole answer. That earlier route is still in the code.',
          tradeoff:
            'Streaming feels faster, but the browser has to reassemble the text. Mine trimmed each piece and guessed where spaces belonged, which is why some words are split in the screenshot. Appending each piece unchanged would fix it.',
        },
        {
          title: 'Keep the conversation in memory',
          choice: 'Store history in one list on the server.',
          alternative: 'Store it per visitor, in a session or a database.',
          tradeoff:
            'It was the quickest way to a working prototype, but everyone shares one history and a restart clears it. Streamed replies also never go back into the model’s context.',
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
        code: `ai_response = ''
for chunk in response:
    if chunk.choices[0].delta.content is not None:
        ai_response += chunk.choices[0].delta.content
        await websocket.send_text(chunk.choices[0].delta.content)
chat_responses.append(ai_response)`,
        note: 'The streaming loop. The finished reply is saved for display, but not to the history sent to the model.',
      },
      evidence: [
        'The screenshots come from the running app in May 2024.',
        'I reviewed the source again in December 2026. I haven’t retested the chat since then.',
      ],
      limitations: [
        'There are no automated tests.',
        'Conversations aren’t private to each visitor, so I don’t link to a live demo.',
        'If the model provider fails, the chat shows the raw error and disconnects.',
      ],
      nextSteps: [
        'Give each visitor their own conversation, and include past replies in the model’s context.',
        'Fix the word spacing and handle disconnects cleanly.',
        'Add a usage limit before sharing a public demo.',
      ],
    },
  },
  {
    slug: 'pupdates-at-the-barn',
    name: 'Pupdates at The Barn',
    category: 'Animal shelter operations',
    summary: 'A shelter app where volunteers log each dog’s shift: notes, activities, training and playmates.',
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
        'I designed the data model and built the Flask application, templates and charts in 2017. In 2024 I came back to it to update its dependencies and parts of the sign-in and database setup.',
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
          title: 'Store training scores as one string',
          choice: 'Join seven scores into a string and read them back by position for the chart.',
          alternative: 'Calculate averages from the numeric columns, which already exist.',
          tradeoff:
            'It made the first chart quick to build. It also duplicates data and only works while every score is a single digit. Today I’d average the columns in SQL.',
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
  {
    slug: 'weather-wizard',
    name: 'Weather Wizard',
    category: 'Weather and external data',
    summary: 'A small React app that checks a pair of coordinates and shows the current weather there.',
    status: 'archived',
    statusLabel: 'Built in 2024',
    featured: false,
    confirmedStack: ['React 18', 'JavaScript', 'Vite', 'OpenWeather API'],
    links: { source: 'https://github.com/laura-mahoney/weather-app' },
    screenshots: [
      {
        src: '/images/projects/weather-wizard.jpg',
        srcSmall: '/images/projects/weather-wizard-800.jpg',
        width: 1280,
        height: 799,
        alt: 'Weather Wizard: a glowing purple and blue panel with latitude and longitude boxes, a Submit button, and results showing the temperature and scattered clouds.',
        caption: 'The original 2024 app running in December 2026, with sample weather data. The °C label is a known bug, listed under limitations.',
      },
    ],
    diagram: {
      kind: 'flow',
      caption: 'One lookup, from the form to the result.',
      steps: [
        { title: 'Form', detail: 'Takes a latitude and a longitude', state: 'built' },
        { title: 'Validation', detail: 'Stops values that are out of range', state: 'built' },
        { title: 'useWeather', detail: 'Requests current conditions from OpenWeather', state: 'built' },
        { title: 'Result', detail: 'Shows the weather, or an error', state: 'built' },
      ],
    },
    caseStudy: {
      problem:
        'This is a deliberately small project about one thing: taking input from a person, calling a service I don’t control, and showing a clear result either way.',
      contribution: 'I built the form, the validation, the data-fetching hook and the styling. The weather data comes from OpenWeather.',
      architecture:
        'The form checks that both coordinates are real numbers in range before anything is sent. A custom React hook, useWeather, makes the request and holds the result and any error. The page only decides what to show.',
      decisions: [
        {
          title: 'Put the request in a custom hook',
          choice: 'Keep fetching, results and errors in useWeather, away from the page.',
          alternative: 'Fetch inside the component, or add a data-fetching library.',
          tradeoff:
            'The component stays simple with no extra dependency. The hook doesn’t yet track loading or cancel old requests, which a library would provide.',
        },
        {
          title: 'Validate before sending',
          choice: 'Check the ranges in the form and show an error beside each field.',
          alternative: 'Send anything and rely on the weather service to reject it.',
          tradeoff: 'People get specific feedback right away. The rules now live in my code and need their own tests.',
        },
        {
          title: 'Ask for coordinates, not a city',
          choice: 'Accept latitude and longitude only.',
          alternative: 'Search by place name.',
          tradeoff: 'It avoids a second lookup and ambiguous names, but few people know their coordinates. City search is the most useful next feature.',
        },
      ],
      excerpt: {
        file: 'src/components/WeatherForm.jsx',
        code: `if (!latitude || isNaN(latitude) || latitude < -90 || latitude > 90) {
  newErrors.latitude = 'Latitude must be a number between -90 and 90';
}
if (!longitude || isNaN(longitude) || longitude < -180 || longitude > 180) {
  newErrors.longitude = 'Longitude must be a number between -180 and 180';
}`,
        note: 'Bad input is caught here, so it never becomes a network request.',
      },
      evidence: [
        'In December 2026 the original code still installed, built and ran without changes.',
        'Using sample data, I checked a successful lookup, an out-of-range latitude and a failed request. The invalid latitude was stopped before any request was sent.',
        'Those were manual checks, and I didn’t test live weather data.',
      ],
      limitations: [
        'Temperatures are requested in Fahrenheit but labeled Celsius.',
        'There’s no loading state, and a slow response can replace a newer one.',
        'There are no automated tests.',
      ],
      nextSteps: [
        'Correct the temperature unit.',
        'Add a loading state and ignore out-of-date responses.',
        'Add city search, and route requests through a small server.',
      ],
    },
  },
];

export const featuredProject = projects.find((p) => p.featured)!;
export const otherProjects = projects.filter((p) => !p.featured);
export const findProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
