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
    underTheHood:
      'A Node.js server checks each question and its forecast, limits use, then asks Claude for the answer.',
    status: 'available',
    statusLabel: 'Built in 2024, rebuilt in 2026',
    confirmedStack: ['React 18', 'JavaScript', 'Node.js', 'WebGL', 'Canvas', 'CSS animation', 'Anthropic API', 'Open-Meteo API'],
    cardStack: ['React 18', 'JavaScript', 'Node.js', 'WebGL', 'Open-Meteo API'],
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
        caption: 'Where it started: the 2024 version, which asked for a latitude and longitude and got its weather from the OpenWeather API. Shown with sample data and its temperature label corrected.',
      },
    ],
    userFlow: {
      intro:
        'How someone might plan a walk in Brisbane, Australia. These phone-size screens are from the live app in December 2026, with the real forecast and the Wizard’s real answer.',
      steps: [
        {
          title: '1. Find a place',
          detail: 'Someone types a few letters and picks from the list. Each match shows its state and country, so it’s easy to tell one Brisbane from another.',
          src: '/images/projects/weather-wizard-flow-1-search.jpg',
          width: 731,
          height: 1499,
          alt: 'The start page, with a sleeping crescent moon. “Brisb” is typed in the search box, and the matches include Brisbane in Queensland, Australia, and Brisbane in California, United States.',
        },
        {
          title: '2. Feel the sky',
          detail: 'A calm gold sun with a few clouds says it’s a warm, overcast morning before they read a number.',
          src: '/images/projects/weather-wizard-flow-2-sky.jpg',
          width: 731,
          height: 1499,
          alt: 'Brisbane in the morning: a smiling gold sun with white clouds reads 79 degrees, overcast, feels like 88.',
        },
        {
          title: '3. Look ahead',
          detail: 'They slide to 1 PM. The stone turns blue and violet, the clouds darken, and the sun starts to worry.',
          src: '/images/projects/weather-wizard-flow-3-later.jpg',
          width: 731,
          height: 1499,
          alt: 'The slider at 1 PM: the sun looks worried behind dark clouds and reads 87 degrees, thunderstorm, feels like 96. The chance of rain is 59 percent.',
        },
        {
          title: '4. Ask the Wizard',
          detail: 'They ask about a walk at 1. The Wizard points to the storm in the forecast and suggests this evening instead.',
          src: '/images/projects/weather-wizard-flow-4-ask.jpg',
          width: 731,
          height: 1499,
          alt: 'The question “Can I go for a walk at 1?” and the Wizard’s answer: hold off, because a thunderstorm is forecast for 1 PM and it feels like 96 degrees. It suggests trying after 7 PM, when skies clear, and checking local alerts.',
        },
      ],
    },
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
    looks: {
      title: 'How the weather sets the mood',
      rules: [
        {
          title: 'The sky',
          detail:
            'Each of the eight kinds of weather has its own sky, by day and by night. Rain and snow gather and clear instead of switching on and off.',
        },
        {
          title: 'The stone',
          detail:
            'There are sixteen sets of colors, a day and a night set for each kind of weather. The temperature slides the swirl toward the warm or cool end of its set, and your finger warms the spot it touches.',
        },
        {
          title: 'The face',
          detail:
            'The app checks a short list in order, and the first match wins: thunder, then freezing cold, then extreme heat, then rain, drizzle or snow. If none of those fit, it sleeps at night and smiles by day. Lightning startles it, and it thinks while the Wizard works on an answer.',
        },
      ],
      shots: [
        { title: 'Sunny, 84°', detail: 'Gold and orange. From 80°, the sunglasses come out.', src: '/images/projects/weather-wizard-mood-sunny.jpg', width: 684, height: 692, alt: 'A gold and orange sun in a silver ring, wearing sunglasses in a light blue sky.' },
        { title: 'Hot, 101°', detail: 'The same colors, leaning warmer. From 95°, it starts to sweat.', src: '/images/projects/weather-wizard-mood-hot.jpg', width: 684, height: 692, alt: 'An orange sun with closed eyes, an open mouth and a drop of sweat.' },
        { title: 'Rain', detail: 'The stone turns blue, clouds roll in, and it gets grumpy.', src: '/images/projects/weather-wizard-mood-rain.jpg', width: 684, height: 692, alt: 'A blue sun with a frown and lowered eyebrows, behind clouds and falling rain.' },
        { title: 'Snow, 20°', detail: 'Icy white and pale blue. At 32° or below, it shivers.', src: '/images/projects/weather-wizard-mood-snow.jpg', width: 684, height: 692, alt: 'A white and pale blue sun with blue cheeks and a wavy mouth, surrounded by clouds and snow.' },
        { title: 'Clear night', detail: 'Blue and violet under the stars, and fast asleep.', src: '/images/projects/weather-wizard-mood-night.jpg', width: 684, height: 692, alt: 'A violet and blue moon with craters, asleep in a dark blue sky full of stars.' },
        { title: 'Night storm', detail: 'Deep indigo and dark clouds. Thunder makes it nervous.', src: '/images/projects/weather-wizard-mood-storm.jpg', width: 684, height: 692, alt: 'An indigo moon with worried eyebrows and a wavy mouth, behind dark clouds and rain.' },
      ],
      caption: 'Pictures from the app’s preview mode, where I pick the weather by hand. The live app follows the real forecast.',
    },
    backendDiagram: {
      kind: 'system',
      caption:
        'What runs where. Weather goes straight to the browser, and anything that needs a secret key or a shared limit goes through the server. Answers come back the same way.',
      root: {
        title: 'Browser',
        detail: 'Shows the weather and takes questions',
        branches: [
          { label: 'Place search and forecast', title: 'Open-Meteo', detail: 'Finds places and sends hourly weather. Needs no key' },
          {
            label: 'Questions and map lookups',
            title: 'Node server',
            detail: 'Checks each request before passing it on',
            points: [
              'Accepts only readings in a sensible range',
              'Allows 10 questions an hour per visitor, 200 a day in total',
              'Keeps the AI key private',
            ],
            branches: [
              { label: 'Question and forecast', title: 'Claude Haiku 5.5', detail: 'Writes the Wizard’s answer' },
              { label: 'Rounded coordinates', title: 'OpenStreetMap', detail: 'Names the spot, about one lookup a second' },
            ],
          },
        ],
      },
    },
    caseStudy: {
      problem:
        'Most weather apps give you numbers, and few people feel anything about a forecast. My first version was worse: it asked for a latitude and longitude, which nobody knows. For the rebuild, I wanted the weather to feel like a mood ring from the 90s: something that changes color with the sky, so you sense the answer before you read a single number.',
      contribution:
        'I led the concept, design direction and product decisions, and built the new version with Claude Code. The 2024 original was my own small React project, built on the OpenWeather API. For the rebuild I switched to Open-Meteo, which doesn’t need a key. The Wizard’s answers come from Claude Haiku 5.5.',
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
    summary: 'A gardening chatbot I built for my mom. It streams plant-care answers as they’re written, and it can look at a photo to help work out what’s wrong with a plant.',
    underTheHood:
      'Answers stream over WebSockets, and each visitor’s chat stays private. 24 automated tests.',
    status: 'available',
    statusLabel: 'Built in 2024, updated in 2026',
    confirmedStack: ['Python', 'FastAPI', 'WebSockets', 'Jinja2', 'JavaScript', 'OpenAI API'],
    ai: {
      api: 'OpenAI API',
      models: [
        { name: 'GPT-6 Luna', use: 'chat and photo diagnosis' },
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
        alt: 'Daffodil’s welcome page, in soft greens. A ladybug climbs a drawing of pink daffodils. The page asks “What are you growing?” above a box that says “Is something wrong with your plant? Drag a photo here or choose one, and Daffodil will look for the problem.” Below are starter questions and a text box with a camera button.',
        caption: 'The live app in December 2026. People can add a photo of a struggling plant, pick a starter question or ask their own.',
      },
      {
        src: '/images/projects/daffodil-answer.jpg',
        srcSmall: '/images/projects/daffodil-answer-800.jpg',
        width: 1280,
        height: 800,
        alt: 'Someone asks which herbs grow well on a windowsill. Daffodil answers with a short introduction and a bulleted list of herbs, including basil, chives and parsley, each with a care tip.',
        caption: 'A real answer. Short paragraphs, bold terms and lists make it easy to skim with dirt on your hands.',
      },
      {
        src: '/images/projects/daffodil-images.jpg',
        srcSmall: '/images/projects/daffodil-images-800.jpg',
        width: 1280,
        height: 799,
        alt: 'Daffodil’s image page, titled “Picture your garden”, with the same pink daffodils and ladybug, four ideas to start from and a box to describe an image.',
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
        { title: 'Chat page', detail: 'Sends the question, and any photo, over a WebSocket', state: 'built' },
        { title: 'FastAPI', detail: 'Checks the limits and adds the conversation so far', state: 'built' },
        { title: 'OpenAI', detail: 'Answers under a plant-care system prompt', state: 'built' },
        { title: 'Stream', detail: 'Forwards each piece of text as it arrives', state: 'built' },
      ],
    },
    caseStudy: {
      problem:
        'My mom is an avid gardener, and I built Daffodil for her. Plant-care questions tend to come with follow-ups. Daffodil gives them a chat of their own, with a model instructed to stick to plants, herbs and flowers and to give clear steps.',
      contribution:
        'I built the application: the FastAPI routes, the WebSocket streaming, the prompt, the photo diagnosis, the chat and image pages, and the deployment setup. The language and image models, GPT-6 Luna and GPT Image 2.6 Flare, are OpenAI’s.',
      architecture:
        'FastAPI serves the page from a Jinja2 template. The browser opens a WebSocket, and the server passes the conversation to GPT-6 Luna through the OpenAI API and forwards each piece of the reply as it arrives. A plant photo takes the same path: it’s sent just before the question, and the prompt asks the model for the most likely cause, how sure it is and what to do next. A separate page sends a text prompt to GPT Image 2.6 Flare and shows the picture it returns.',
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
          title: 'Keep plant photos small and private',
          choice:
            'Shrink each photo in the browser before sending it, never save it to disk, and keep only the latest one in the conversation.',
          alternative: 'Send the original photo and keep every one in the conversation.',
          tradeoff:
            'Smaller photos cost less, and redrawing them removes hidden details such as where they were taken. But fine detail can be lost, and Daffodil can’t look back at an earlier photo once a new one arrives.',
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
    if not chunk.choices:
        continue
    choice = chunk.choices[0]
    cut_off = cut_off or choice.finish_reason == "length"
    if text := choice.delta.content:
        reply += text
        await websocket.send_json({"type": "delta", "text": text})`,
        note: 'The streaming loop. Each piece goes to the browser untouched, and the finished reply joins the history sent with the next question. If an answer hits the length limit, the page says so and explains how to get the rest.',
      },
      evidence: [
        'The app is live, and anyone can try it.',
        'Automated tests cover private conversations, exact spacing, cut-off answers, error messages, photos and usage limits, using a stand-in for OpenAI. All 24 passed on December 29, 2026.',
        'The first three screenshots show the current design, from December 2026.',
      ],
      limitations: [
        'Conversations aren’t saved, so reloading the page starts a new one.',
        'All visitors share a daily limit, so a busy day could use it up for everyone.',
        'Usage counts live in memory, so a restart resets them.',
        'A diagnosis from a photo can be wrong. The prompt tells Daffodil to say how sure it is, and never to say from a photo that a plant is safe to eat.',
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
    summary:
      'A shift log for shelter dogs, inspired by volunteering at a dog rescue. Each crew records how the dogs did and which ones to keep apart, so the next crew can pick up where they left off.',
    underTheHood:
      'A 15-table PostgreSQL database behind a Flask app, with 113 automated tests.',
    status: 'available',
    statusLabel: 'Built in 2017, rebuilt in 2026',
    confirmedStack: ['Python', 'Flask', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'JavaScript', 'D3', 'pytest'],
    links: {
      source: 'https://github.com/laura-mahoney/The-Barn',
      liveDemo: 'https://the-barn-w17i.onrender.com',
    },
    screenshots: [
      {
        src: '/images/projects/pupdates-barn.jpg',
        srcSmall: '/images/projects/pupdates-barn-800.jpg',
        width: 1280,
        height: 800,
        alt: 'The Pupdates home page. A red-edged alert at the top says “Keep Spot and Toby apart”. Below it are the latest shift, photos of the dogs that still need a pupdate, and notes from the last crew.',
        caption: 'The live demo, with a made-up crew. Volunteers see which dogs to keep apart, which still need a pupdate and what the last crew wrote.',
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
        src: '/images/projects/pupdates-alert.jpg',
        srcSmall: '/images/projects/pupdates-alert-800.jpg',
        width: 1280,
        height: 800,
        alt: 'An alert open on Toby’s page: “Keep apart from Spot. Spot kept pinning Toby and growled when he got back up. We moved Toby inside.” It has the date, a link to Spot’s page and a way to clear the alert.',
        caption: 'Choosing “More” on an alert opens what happened and when. This one is sample data.',
      },
      {
        src: '/images/projects/pupdates-friends.jpg',
        srcSmall: '/images/projects/pupdates-friends-800.jpg',
        width: 1280,
        height: 780,
        alt: 'Round photos of the dogs, with blue lines joining close friends. A dashed red line with a cross runs between Spot and Toby.',
        caption: 'The relationship map. Blue lines join close friends, and a dashed red line means keep these two apart.',
      },
    ],
    userFlow: {
      intro:
        'How one shift works, following a dog named Lolo. These phone-size screens are from the live demo and use its sample data.',
      steps: [
        {
          title: '1. Start a shift',
          detail: 'A volunteer sets the time, adds who they’re working with, and reads what the last crew left for them.',
          src: '/images/projects/pupdates-flow-1-start.jpg',
          width: 731,
          height: 1499,
          alt: 'A form to start a new shift, with the date, time, length and crew. Below it is a note from the last crew about running out of peanut butter.',
        },
        {
          title: '2. Write Lolo’s pupdate',
          detail: 'They say how she did, tap what she did, and score only the commands she practiced.',
          src: '/images/projects/pupdates-flow-2-write.jpg',
          width: 731,
          height: 1499,
          alt: 'Lolo’s pupdate, marked Saved. The note says “Lolo had a great day!”, the flirt pole activity is selected, and wait, sit and down are each scored 4 out of 5.',
        },
        {
          title: '3. See who’s left',
          detail: 'Lolo drops off the list. The bar shows how far along the shift is, and tapping a face opens that dog’s pupdate.',
          src: '/images/projects/pupdates-flow-3-left.jpg',
          width: 731,
          height: 1499,
          alt: 'The home page, with an alert to keep Spot and Toby apart. Below it, 14 of 15 dogs still need a pupdate, with a progress bar and photos of the dogs left.',
        },
        {
          title: '4. The next crew catches up',
          detail: 'Whoever comes in next opens Lolo’s page and sees how she did, who she played with and what came before.',
          src: '/images/projects/pupdates-flow-4-read.jpg',
          width: 731,
          height: 1499,
          alt: 'Lolo’s page: her photo and details, then a timeline of pupdates. The newest says she had a great day, used the flirt pole, and played with Matzo and Zelda.',
        },
      ],
    },
    featureFlow: {
      title: 'Keeping two dogs apart',
      intro:
        'When two dogs don’t get along, every crew after that needs to know. This follows one conflict from the first report until it’s cleared, using sample data.',
      steps: [
        {
          title: '1. Record the conflict',
          detail: 'In Toby’s pupdate, a crew member picks the dog he didn’t get along with, writes what happened and saves it.',
          src: '/images/projects/pupdates-alert-1-report.jpg',
          width: 731,
          height: 1499,
          alt: 'The end of Toby’s pupdate form. Under “Didn’t get along with”, Spot is selected, and the note says Spot kept pinning Toby and growled when he got back up.',
        },
        {
          title: '2. Every crew sees it',
          detail: 'The alert goes to the top of the barn page and onto both dogs’ pages. “More” opens what happened.',
          src: '/images/projects/pupdates-alert-2-warn.jpg',
          width: 731,
          height: 1499,
          alt: 'The barn page with a red-edged alert at the top: “Keep Spot and Toby apart”, and a button that says “More”.',
        },
        {
          title: '3. Check the map',
          detail: 'Choosing Toby shows every dog he has played with in blue, and the one to keep him away from in red.',
          src: '/images/projects/pupdates-alert-3-map.jpg',
          width: 731,
          height: 1499,
          alt: 'The relationship map with Toby chosen. Blue lines lead to Zelda, Freckles and Big-Elf, and a dashed red line with a cross leads to Spot. A box below says “Keep Toby apart from Spot”.',
        },
        {
          title: '4. Clear it when it’s safe',
          detail: 'Someone has to say why it’s safe now. The conflict then moves to “Resolved conflicts” on both dogs’ pages, with who cleared it and when.',
          src: '/images/projects/pupdates-alert-4-clear.jpg',
          width: 731,
          height: 1499,
          alt: 'The alert open on Toby’s page, with “Clear this alert” expanded. It asks why it’s safe for Toby and Spot to play together now, and the answer says they walked on leash together twice with no trouble.',
        },
      ],
    },
    otherFeatures: {
      title: 'Also in the app',
      items: [
        {
          title: 'Add a dog',
          detail: 'When a dog arrives, a volunteer adds its photo, breed, age and kennel, and it gets its own page.',
        },
        {
          title: 'Move or adopt',
          detail: 'A dog’s page records when it moves to another kennel, gets adopted or comes back.',
        },
        {
          title: 'Leave a note for the next crew',
          detail: 'Before finishing a shift, the crew can write how the barn is doing as a whole, such as supplies and chores.',
        },
        {
          title: 'Look back at past shifts',
          detail: 'Every shift keeps its crew, its note and the pupdates they wrote.',
        },
      ],
      screenshots: [
        {
          src: '/images/projects/pupdates-add-dog.jpg',
          srcSmall: '/images/projects/pupdates-add-dog-800.jpg',
          width: 1280,
          height: 800,
          alt: 'The “Add a dog” form, which asks for a name, breed, intake date, age, gender, whether the dog is altered, a kennel and a photo.',
          caption: 'The form for a new dog.',
        },
        {
          src: '/images/projects/pupdates-past-shift.jpg',
          srcSmall: '/images/projects/pupdates-past-shift-800.jpg',
          width: 1280,
          height: 800,
          alt: 'A past shift from December 28, 2026: who worked it, their note about running out of peanut butter, an alert to keep Spot and Toby apart, and the first of the dog pupdates.',
          caption: 'A past shift from the live demo’s sample data.',
        },
      ],
    },
    diagram: {
      kind: 'schema',
      caption:
        'All fifteen tables, drawn from the SQLAlchemy models. PK marks a primary key and FK a foreign key. dog_pupdate sits at the center: each row is one dog on one shift, and a unique constraint on that pair stops a second report. dog_alert points at dog twice, once for each dog to keep apart.',
      tables: [
        {
          name: 'positions',
          at: [0, 1],
          columns: [['pos_code', 'PK']],
        },
        {
          name: 'barncrew',
          at: [1, 1],
          columns: [['crew_id', 'PK'], ['fname'], ['lname'], ['email'], ['phone'], ['password'], ['pos_code', 'FK']],
        },
        {
          name: 'shift_crew',
          at: [2, 1],
          columns: [['shift_id', 'PK FK'], ['crew_id', 'PK FK'], ['role']],
        },
        {
          name: 'shift',
          at: [3, 1],
          columns: [['shift_id', 'PK'], ['date_time'], ['hours']],
        },
        {
          name: 'shift_pupdate',
          at: [4, 1],
          columns: [['shift_id', 'PK FK'], ['notes']],
        },
        {
          name: 'kennel',
          at: [0, 238],
          columns: [['kennel_id', 'PK'], ['dog_door'], ['size'], ['indoor']],
        },
        {
          name: 'kennel_stay',
          at: [1, 238],
          columns: [['stay_id', 'PK'], ['dog_id', 'FK'], ['kennel_id', 'FK'], ['start_date'], ['end_date'], ['end_reason']],
        },
        {
          name: 'dog',
          at: [2, 238],
          columns: [['dog_id', 'PK'], ['dog_name'], ['breed'], ['gender'], ['altered'], ['birth_date'], ['dog_pic']],
        },
        {
          name: 'dog_pupdate',
          at: [3, 238],
          columns: [['pupdate_id', 'PK'], ['shift_id', 'FK'], ['dog_id', 'FK'], ['notes']],
        },
        {
          name: 'command_score',
          at: [4, 238],
          columns: [['pupdate_id', 'PK FK'], ['command_id', 'PK FK'], ['score']],
        },
        {
          name: 'dog_pupdate_playmate',
          at: [2, 475],
          columns: [['pupdate_id', 'PK FK'], ['dog_id', 'FK'], ['playmate_id', 'PK FK']],
        },
        {
          name: 'dog_alert',
          at: [1, 475],
          columns: [
            ['alert_id', 'PK'],
            ['dog_a_id', 'FK'],
            ['dog_b_id', 'FK'],
            ['shift_id', 'FK'],
            ['what_happened'],
            ['cleared_on'],
            ['cleared_by', 'FK'],
            ['cleared_reason'],
          ],
        },
        {
          name: 'dog_pupdate_activity',
          at: [3, 414],
          columns: [['pupdate_id', 'PK FK'], ['activity_id', 'PK FK']],
        },
        {
          name: 'activity',
          at: [3, 545],
          columns: [['activity_id', 'PK'], ['label']],
        },
        {
          name: 'command',
          at: [4, 414],
          columns: [['command_id', 'PK'], ['label']],
        },
      ],
      relations: [
        { from: ['barncrew', 'pos_code'], to: ['positions', 'pos_code'], route: 'left', optional: true },
        { from: ['shift_crew', 'crew_id'], to: ['barncrew', 'crew_id'], route: 'left' },
        { from: ['shift_crew', 'shift_id'], to: ['shift', 'shift_id'], route: 'right' },
        { from: ['shift_pupdate', 'shift_id'], to: ['shift', 'shift_id'], route: 'left', unique: true },
        { from: ['kennel_stay', 'kennel_id'], to: ['kennel', 'kennel_id'], route: 'left' },
        { from: ['kennel_stay', 'dog_id'], to: ['dog', 'dog_id'], route: 'right' },
        { from: ['dog_pupdate', 'shift_id'], to: ['shift', 'shift_id'], route: 'up' },
        { from: ['dog_pupdate', 'dog_id'], to: ['dog', 'dog_id'], route: 'left' },
        { from: ['command_score', 'pupdate_id'], to: ['dog_pupdate', 'pupdate_id'], route: 'left' },
        { from: ['command_score', 'command_id'], to: ['command', 'command_id'], route: 'down' },
        { from: ['dog_pupdate_activity', 'pupdate_id'], to: ['dog_pupdate', 'pupdate_id'], route: 'up' },
        { from: ['dog_pupdate_activity', 'activity_id'], to: ['activity', 'activity_id'], route: 'down' },
        { from: ['dog_pupdate_playmate', 'pupdate_id'], to: ['dog_pupdate', 'pupdate_id'], route: 'around' },
        { from: ['dog_pupdate_playmate', 'playmate_id'], to: ['dog', 'dog_id'], route: 'up' },
        { from: ['dog_alert', 'dog_a_id'], to: ['dog', 'dog_id'], route: 'right' },
        { from: ['dog_alert', 'dog_b_id'], to: ['dog', 'dog_id'], route: 'right' },
        { from: ['dog_alert', 'shift_id'], to: ['shift', 'shift_id'], route: { turnX: 421, turnY: 213, endX: 691 } },
        { from: ['dog_alert', 'cleared_by'], to: ['barncrew', 'crew_id'], route: { turnX: 190, turnY: 213, endX: 305 }, optional: true },
      ],
    },
    caseStudy: {
      problem:
        'I volunteered at BADRAP, a dog rescue in Oakland, and wanted to build a better way to keep track of the dogs. Volunteers work in shifts, so whoever arrives next needs to know how each dog is doing: what it practiced, who it played with and anything to watch for. Pupdates keeps those notes in one place, organized by shift and by dog, and warns every crew about dogs that should be kept apart.',
      contribution:
        'I built the original by myself in 2017: the data model, the Flask server, the pages and the charts. In 2026 I came back to it with Claude Code to redesign it, rebuild the data model, and add migrations and tests.',
      architecture:
        'Flask handles the pages and SQLAlchemy talks to the database. When a volunteer saves a dog’s pupdate, the notes, activities, scores and playmates are written in one transaction, so a failure can’t leave half a report. A dog’s page turns that history into averages and trend lines, and the relationship map is worked out from who played together, plus the conflicts crews have recorded. The app is built for PostgreSQL. The public demo can’t save anything, so it runs on a small SQLite file instead.',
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
          title: 'Record which dogs to keep apart',
          choice:
            'Store each conflict in its own table. A volunteer reports what happened, and every crew sees a warning until someone clears the alert and says why.',
          alternative: 'Work it out from which dogs haven’t played together.',
          tradeoff:
            'Someone has to write it down. But two dogs that have never played together may just not have met, so a guess could be wrong. The lower dog ID always goes first, so Spot and Toby can’t be stored again as Toby and Spot, and cleared alerts stay as history.',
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
        'On December 30, 2026, all 113 tests passed on SQLite. They cover the database rules, the migrations and the main pages.',
        'The tests include two people trying to save the same dog’s pupdate. The second gets a message instead of overwriting the first.',
        'The live demo’s main pages all loaded on December 30, 2026.',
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
    underTheHood:
      'Built so far: strict data checks and a command-line tool. The AI agent comes next.',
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

export const findProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
