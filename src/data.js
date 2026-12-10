// All the words and numbers on the site live here.
// Edit this file to change the content. No need to touch the components.

const email = 'shobhs.gupta.02@gmail.com'

export const profile = {
  name: 'Shobha Gupta',
  degree: 'MS in Data Science, University of Maryland',
  // Put your photo in the `public` folder (for example public/photo.jpg), then set
  // photo: 'photo.jpg'. While this is empty the page shows no photo.
  photo: 'photo.jpg',
  photoAlt: 'Shobha Gupta',
  email,
  links: {
    github: 'https://github.com/Under-the-stars',
    linkedin: 'https://www.linkedin.com/in/shobha-gupta-572396268/',
    email: `mailto:${email}`,
  },
}

export const hero = {
  headline: 'I build AI agents that do the boring work so humans don’t have to.',
  subline:
    'Mine retry before they complain, which is more than I can say for most of us.',
  intro:
    'MS in Data Science from the University of Maryland, currently researching causal inference and AI agents with Prof. Saggese’s team.',
}

export const about = [
  'I have an MS in Data Science from the University of Maryland, College Park, which I finished in May 2026. Before that I did a BTech in Electronics Engineering, with a minor in AI and machine learning, at Mumbai University, graduating in 2024.',
  'Right now I’m doing research with Prof. Saggese’s team at the University of Maryland. One project asks whether a founder’s age really changes a startup’s chances, or whether other things travel with age and explain it. The other tests whether a reviewer agent makes AI systems for data science more reliable when the data is broken.',
  'What I enjoy most is messy problems: tangled data, a question that is harder than it looks, and the slow work of figuring out what is actually true. I like building AI agents, and I like checking them even more.',
]

export const toolkit = [
  'Python',
  'SQL',
  'R',
  'LangGraph',
  'LangChain',
  'CrewAI',
  'RAG',
  'PyTorch',
  'scikit-learn',
  'FastAPI',
  'Docker',
]

export const toolkitNote = 'Plus a healthy distrust of any output nobody validated.'

export const certifications = ['Microsoft DP-700']

// Add a role title or dates to any job by adding `role` or `when`.
export const experience = {
  now: [
    {
      org: 'Momenttext',
      role: 'Junior AI Engineer',
      when: 'Jan 2026 to present',
      quip: 'Seven agents, one pipeline, zero tolerance for silent failures.',
      points: [
        'Built a production LangGraph workflow that turns multilingual meeting transcripts into structured Google Sheets reports. It cut manual documentation effort by 80 to 90% and raised action-item completeness by 40% over manual notes.',
        'Added schema validation with exponential-backoff retries and code checks at every stage. That cut hallucinated or incomplete extractions by about 90%, checked against the raw transcripts.',
        'Built an in-house agent orchestration framework (FastAPI, React, SQLite task queue) where a CEO agent hands work to a CTO executor agent.',
      ],
    },
    {
      org: 'University of Maryland research team',
      role: 'Researcher, advised by Prof. Giacinto Paolo Saggese',
      when: 'Aug 2026 to present',
      quip: 'Two projects: who notices broken data, and whether founder age drives startup success.',
      points: [
        'Benchmarked a reviewer agent for data science pipelines, then rebuilt the whole evaluation after finding my first comparison was not fair.',
        'Assembled a dataset of about 2,050 founders from Crunchbase, Y Combinator and LinkedIn for a causal study of age and startup success.',
        'Writing up both: a blog post on the benchmark, and a paper on the founder study.',
      ],
    },
  ],
  before: [
    {
      org: 'Gxpress Solutions',
      role: 'Data analyst intern',
      when: 'Jun to Aug 2025',
      quip: 'Forecasting is just guessing with better manners.',
      points: [
        'Analyzed cross-border logistics and Amazon FBA data to find bottlenecks, improving on-time delivery by about 14%.',
        'Built demand forecasting models that cut forecast error by about 20% and kept more stock available.',
      ],
    },
    {
      org: 'University of Maryland',
      role: 'Graduate teaching assistant',
      when: 'Sep 2024 to May 2026',
      quip: 'Taught statistics on purpose.',
      points: [
        'Designed 100+ lab exercises on hypothesis testing, probability distributions and regression.',
        'Automated assessment with R/exams, cutting grading effort by about 40%.',
      ],
    },
    {
      org: 'Square Yards',
      role: 'Data scientist',
      when: 'Jun 2023 to Jul 2024',
      quip: 'Five million rows walk into a database, and every one has opinions about formatting.',
      points: [
        'Stabilized preprocessing pipelines for 5M+ multilingual real estate records, lifting dataset completeness by about 30% and cutting manual effort by about 50%.',
        'Designed regex-driven extraction across Marathi, Hindi and English listings, improving key-field accuracy by 25 to 40%.',
      ],
    },
  ],
}

// Steps of the retry demo are in the component. This is just the caption.
export const retryCaption =
  'A simplified sketch. The real pipeline has seven agents and stronger opinions.'

export const paper = {
  heading: 'Teaching a diffusion model about jewelry',
  title:
    'Revolutionizing Jewellery Design through Stable Diffusion Model: Bridging the Gap between Consumer Preferences and Designer Creativity',
  venue:
    '2024 4th International Conference on Intelligent Technologies (CONIT), Bangalore, India',
  doi: 'https://doi.org/10.1109/CONIT61985.2024.10626785',
  blurb:
    'I fine-tuned an image model on jewelry prompts, so what customers describe and what designers imagine can meet somewhere in the middle. It got published at IEEE CONIT 2024.',
  keywords: [
    'Stable Diffusion',
    'LoRA',
    'Text-to-image',
    'Diffusion models',
    'Generative AI',
    'Transfer learning',
  ],
  citation:
    'S. Gupta, S. Vishwakarma and K. Srivastava, "Revolutionizing Jewellery Design through Stable Diffusion Model: Bridging the Gap between Consumer Preferences and Designer Creativity," 2024 4th International Conference on Intelligent Technologies (CONIT), Bangalore, India, 2024, pp. 1-8, doi: 10.1109/CONIT61985.2024.10626785.',
}

export const project = {
  question: 'Does founder age drive startup success?',
  summary:
    'A causal inference study with Prof. Saggese and the research team at the University of Maryland. I designed the causal diagram and built the founder-level dataset the team analyzes.',
  period: 'Aug 2026 to present',
  place: 'Remote',
  tags: [
    'Causal inference',
    'DAGs',
    'Propensity score matching',
    'Rosenbaum bounds',
    'Fuzzy name matching',
    'Data pipelines',
    'PhantomBuster',
    'GitHub pull requests',
    'Regression',
  ],
}

export const projectResult = {
  title: 'Where the analysis stands',
  asOf: 'Updated December 2026',
  text: 'The dataset now holds about 2,050 founder records, and 1,577 of them have an estimated age at founding. Of those, 943 belong to companies with a known outcome (acquired or public versus shut down), and that is the sample the models use. Everything below is an association, not a causal effect.',
  table: {
    title: 'What each hypothesis shows so far',
    note: 'Odds ratios (OR) above 1 mean higher odds of success. Intervals in brackets are 95% confidence intervals.',
    head: ['Question', 'What we see', 'Verdict'],
    rows: [
      [
        'Does age matter?',
        'Success rises from 52% (24 and under) to 71% (35 to 39). Below 40, odds are about 1.5 times higher per extra decade (1.11 to 2.04).',
        'Positive, moderate',
      ],
      [
        'Is it an inverted U?',
        'The age-squared term is not significant (p = 0.13) and the turning point is unstable. Only 33 founders are 40 or older.',
        'Not supported',
      ],
      [
        'Does an Ivy League school help?',
        'Success is 53% for Ivy founders and 57% for others. Adjusted OR 0.84 (0.57 to 1.24).',
        'No benefit seen',
      ],
      [
        'Do master’s or PhD degrees help?',
        'Master’s OR 1.30 (0.92 to 1.85), doctoral OR 0.87 (0.52 to 1.45), both against a bachelor’s.',
        'No clear effect',
      ],
      [
        'Does the definition of success matter?',
        'Age is significant for “exit vs shut down” and for survival, but not for the other three definitions. Ivy and degrees are null in all five.',
        'Partly',
      ],
      [
        'Does relevant experience help?',
        'Only 52 founders have a known prior job and outcome.',
        'Too little data',
      ],
      [
        'Does the age mix in a team help?',
        'Across 303 teams, a 10+ year spread succeeded 65% of the time against 59% and 52%. Only 17 teams have that spread.',
        'Too little data',
      ],
    ],
  },
  robustness:
    'The age result is weaker than in an earlier run on 600 founders (about 2.4 times per decade then, about 1.5 now). Part of the reason is that the new batch has more ages inferred from graduation years, which are less certain. Dropping low-confidence ages or manually found ages leaves the effect positive but borderline. Restricting to US founders gives 1.48 (p = 0.04). A Bayesian version agrees in direction, though its sampler logged some divergences, so I treat it as a rough check.',
  limits: [
    'Unmeasured founder ability could explain any of these patterns.',
    'Dropping companies that are still active could bias the age result if younger founders are more often still active.',
    'Age is estimated from graduation years, not a verified birthdate.',
    'The profile scrape kept only two schools per person, so higher degrees are undercounted.',
  ],
  next: 'Next: re-scrape full education and work histories so the degree and experience questions can be tested, then run the matching and sensitivity checks.',
}

// Steps of the data pipeline. Numbers come from the project writeup.
export const pipelineSteps = [
  {
    id: 'crunchbase',
    title: 'Crunchbase export',
    stat: '~54K',
    unit: 'companies',
    text: 'The starting point is a large Crunchbase export. It has a lot of companies, but not the founder details the study needs.',
  },
  {
    id: 'match',
    title: 'Match to Y Combinator',
    stat: '1,005',
    unit: 'companies linked',
    text: 'Company names rarely match exactly across sources, so I matched on exact names first and then used fuzzy matching for the near misses. That linked the Crunchbase companies to the Y Combinator data.',
  },
  {
    id: 'reshape',
    title: 'Reshape to founders',
    stat: '1,738',
    unit: 'founder-level records',
    text: 'The study asks about founders, not companies. I reshaped 964 companies into 1,738 founder-level records so each founder can be analyzed on their own.',
  },
  {
    id: 'linkedin',
    title: 'Source and verify profiles',
    stat: '1,500',
    unit: 'profiles verified',
    text: 'Using the lab’s PhantomBuster setup, I sourced founder LinkedIn profiles, then cleaned and verified 1,500 of them.',
  },
  {
    id: 'status',
    title: 'Check company status',
    stat: '964',
    unit: 'companies checked',
    text: 'I checked the current status of all 964 companies, since startup success is the outcome the study measures.',
  },
  {
    id: 'delivery',
    title: 'Deliver to the team',
    stat: 'PRs',
    unit: 'reviewed in the lab repo',
    text: 'The dataset reached the team through pull requests in the lab’s shared GitHub repo. I also wrote a project README and a data-generation writeup covering methods, sources, and limitations.',
  },
]

// The causal diagram. These nodes are ILLUSTRATIVE placeholders.
// Replace them with the team’s final DAG (and set `illustrative` to false)
// once your advisor confirms what can be shown publicly.
export const dag = {
  illustrative: true,
  nodes: [
    {
      id: 'age',
      label: 'Founder age',
      role: 'treatment',
      x: 110,
      y: 200,
      text: 'The thing the study asks about. We want to know whether it changes how startups turn out.',
    },
    {
      id: 'success',
      label: 'Startup success',
      role: 'outcome',
      x: 650,
      y: 200,
      text: 'What the study measures. This is why the pipeline checks the current status of every company.',
    },
    {
      id: 'cohort',
      label: 'Founding year',
      role: 'confounder',
      x: 250,
      y: 55,
      text: 'Market conditions and who becomes a founder both change over time, so founding year can affect age and success together.',
    },
    {
      id: 'ecosystem',
      label: 'Location',
      role: 'confounder',
      x: 520,
      y: 55,
      text: 'Some places have more funding and more experienced founders, so location can push on both age and success.',
    },
    {
      id: 'experience',
      label: 'Industry experience',
      role: 'mediator',
      x: 290,
      y: 345,
      text: 'Older founders tend to have more of it, and it can help a company succeed. That makes it part of how age could matter.',
    },
    {
      id: 'funding',
      label: 'Funding access',
      role: 'mediator',
      x: 530,
      y: 345,
      text: 'Age might change who investors back, and funding then affects success. It sits on the path from age to success.',
    },
  ],
  edges: [
    ['cohort', 'age'],
    ['cohort', 'success'],
    ['ecosystem', 'age'],
    ['ecosystem', 'success'],
    ['age', 'experience'],
    ['experience', 'success'],
    ['age', 'funding'],
    ['funding', 'success'],
    ['age', 'success'],
  ],
}

export const roles = {
  treatment: {
    name: 'Treatment',
    text: 'The thing we want to know the effect of.',
  },
  outcome: {
    name: 'Outcome',
    text: 'What we measure to see the effect.',
  },
  confounder: {
    name: 'Confounder',
    text: 'Affects both age and success. We adjust for these, or we could mistake their effect for the effect of age.',
  },
  mediator: {
    name: 'Mediator',
    text: 'Sits on the path from age to success. We leave these alone when estimating the total effect, because adjusting for them would remove part of the effect we are looking for.',
  },
}

export const methods = [
  {
    title: 'Regression on founder age',
    status: 'Done',
    text: 'Models the odds of startup success as founder age changes, with controls for industry, founding period and region. It shows an association, and it is where the numbers above come from. A Bayesian version and propensity-weighted checks for the Ivy and degree questions agree in direction.',
  },
  {
    title: 'Propensity score matching',
    status: 'Planned',
    text: 'Pairs up companies that look alike on the confounders we measured but differ in founder age. Comparing those pairs is a fairer test than comparing everyone.',
  },
  {
    title: 'Rosenbaum bounds',
    status: 'Planned',
    text: 'Matching can only account for what we measured. This check asks how strong a hidden factor would have to be to overturn the result.',
  },
]

// Off the clock. Add favorites to the lists below and they show up on the page.
export const fun = {
  heading: 'Off the clock',
  intro: 'When I’m not making computers do fancy things, this is where my time goes.',
  anime: {
    title: 'Anime',
    text: 'I watch a lot of it. Anime taught me that every hard problem is a boss fight, every boss fight comes with a training arc, and nothing important gets solved in the first episode. I debug the same way.',
    favorites: [], // e.g. ['Show one', 'Show two']
    // Pictures sit beside the text, top to bottom. Files live in the `public` folder.
    images: [
      {
        src: 'anime.jpg',
        alt: 'Goku in his strongest form, holding a ball of energy, with the quote: Keep training and get stronger. I’ll always be one step ahead of you, though!',
      },
    ],
    // This one sits under the text, in the left column.
    wideImage: {
      src: 'anime-wide.jpg',
      alt: 'Asta from Black Clover with the words: My magic is never giving up. Surpass your limits right here, right now.',
    },
  },
  f1: {
    title: 'Formula 1',
    text: 'Huge fan. It’s engineering, data, and strategy at 300 km/h, with a call from the pit wall that looks like genius or a disaster depending on the final lap. Think you have the reflexes? Five lights, then nothing, then go.',
    favorites: [], // e.g. ['Team', 'Driver']
    image: 'f1.jpg',
    imageAlt: 'Ayrton Senna’s yellow, green and blue helmet in the sun',
    quotesTitle: 'Two Ayrton Senna quotes I keep coming back to',
    quotes: [
      'By being a racing driver you are under risk all the time. By being a racing driver means you are racing with other people. And if you no longer go for a gap that exists, you are no longer a racing driver because we are competing, we are competing to win.',
      'Being second is to be the first of the ones who lose.',
    ],
    quoteBy: 'Ayrton Senna',
    quoteNote:
      'To me this is not about being full of yourself. It is about believing in yourself and never choosing to give up, no matter what. It does not matter who supports you and who doesn’t. What matters is that you keep your faith in yourself and keep the fire to chase your dreams and goals.',
  },
  cars: {
    title: 'Cars',
    text: 'I love cars. One day I want to build a powerful race car myself, and to own my dream car, a 1970 Mustang Mach 1. Right now the ambition is a few steps ahead of the toolbox, which is a perfectly good place to start.',
    image: 'mach1.jpg',
    imageAlt: 'A black 1970 Ford Mustang Mach 1 with chrome wheels',
  },
}

// Flip `done` to true as you hit each stage.
export const carBuild = [
  { label: 'Decide that I’m going to build a car', done: true },
  { label: 'Watch F1 races, strictly for research', done: true },
  { label: 'Learn how an engine actually works', done: false },
  { label: 'Sketch the first design', done: false },
  { label: 'Find a garage and some questionable tools', done: false },
  { label: 'Build the thing', done: false },
  { label: 'Own a 1970 Mustang Mach 1', done: false },
]

// Research projects from GitHub. Numbers come from the project README.
export const researchIndex = [
  { href: '#paper', label: 'Published paper' },
  { href: '#founder-age', label: 'Founder age study' },
  { href: '#benchmark', label: 'Agent benchmark' },
  { href: '#forecasting', label: 'Transformer forecasting' },
]

export const benchmarkProject = {
  title: 'Does a reviewer agent make data science AI more reliable?',
  tag: 'Course project, DATA605, University of Maryland, Spring 2026',
  repo: 'https://github.com/Under-the-stars/Benchmarking-in-Agentic-Reasoning-for-Data-Science-',
  blurb:
    'A LangGraph pipeline with a built-in reviewer, tested against a one-pass pipeline and AutoGluon, first on clean data and then on data I damaged on purpose. My early numbers made LangGraph look like the winner. When I looked closer, the test was not fair, so I rebuilt it and reran everything.',
  questions: [
    'Does a multi-agent pipeline with a Reviewer produce more reliable results than a single-pass pipeline and AutoGluon?',
    'Does that hold when the data is corrupted: flipped labels, impossible values, a leaked feature?',
  ],
  agentsIntro:
    'Five agents pass the work along, and the fourth one is allowed to say no. Rules route the graph. The LLM only writes the plan note and the summary. Click through them.',
  tag: 'Research with Prof. Saggese, University of Maryland, 2026',
  repo: 'https://github.com/Under-the-stars/Benchmarking-in-Agentic-Reasoning-for-Data-Science-',
  blurb:
    'I built a LangGraph pipeline with a built-in reviewer agent and tested it against a one-pass pipeline and AutoGluon, on clean data and on data I damaged on purpose. After my first numbers looked too good, I rebuilt the test so every system gets the same data and the same split, then reran it.',
  questions: [
    'Does a multi-agent pipeline with a Reviewer give more reliable results than a single-pass pipeline and AutoGluon?',
    'Does that hold when the data is corrupted: flipped labels, impossible values, a leaked feature?',
  ],
  agentsIntro:
    'Five agents pass the work along, and the fourth one is allowed to say no. By default, rules route the graph, and the LLM only writes the plan note and the summary. Click through them.',
  agents: [
    {
      id: 'planner',
      title: 'Planner',
      text: 'Reads the schema, decides what kind of problem this is, and lists what could go wrong.',
    },
    {
      id: 'eda',
      title: 'EDA Analyst',
      text: 'Fills in missing values using training rows only, then applies any fixes the Reviewer asks for, like dropping a row or a column.',
    },
    {
      id: 'architect',
      title: 'ML Architect',
      text: 'Trains the candidate models and picks the best one by cross-validated MCC on training data only.',
      text: 'Trains three standard models, picks the best one by cross-validated MCC on training data only, and scores it on the held-out test set.',
    },
    {
      id: 'reviewer',
      title: 'Quality Reviewer',
      text: 'The one who says no. The fixed version drops impossible values, flags a leaked feature (one feature that separates the classes almost perfectly, or a score that collapses when it is removed), and flags rows that look mislabeled. It removes those rows only if a nested cross-validation test shows that removing them helps. If the model is degenerate, it retries with class weights, a tuned threshold, or another model.',
      text: 'The one who says no. It drops impossible values, flags a leaked feature, flags rows that look mislabeled, and retries when the model just says yes to everyone. It can send the work back up to three times.',
    },
    {
      id: 'writer',
      title: 'Report Writer',
      text: 'Records the plan, what was fixed, the metrics and the full log.',
    },
  ],
  fixNote:
    'The first round compared systems that were not playing the same game. Each had its own train and test split and its own models. The damage I added to the data was not seeded, so it could not be repeated. The heart disease test set had only 61 rows, and I chose models by F1 on it. F1 gives a good score to a model that just answers yes every time. The rebuilt benchmark gives every system the same split, features and candidate models, picks models using training data only, and applies seeded damage to training data only.',
  datasetsNote:
    'Three datasets: Heart Disease (303 rows, 10 seeds), NYC Taxi (5,000 rows, 3 seeds), and Amazon Beauty Reviews (5,000 rows, 3 seeds). Label noise is 0, 5, 15 or 30%, plus injected impossible values. The score is MCC on a held-out test set (0 is chance, 1 is perfect), averaged over seeds. An always-positive model scores MCC 0 everywhere.',
  findingsIntro: 'In one line: the Reviewer does not make the models more accurate, but it does catch broken data that the other systems pass along.',
  findings: [
    'Accuracy is a draw. On Heart Disease and Amazon, LangGraph, the single agent and AutoGluon sit inside each other’s spread, and on Taxi the simple models beat AutoGluon.',
    'Impossible values never got through. The Reviewer found every one I planted, on all three datasets.',
    'It spotted a planted leak. I added a near-copy of the label as a feature. The single agent and the graph without a Reviewer both reported a perfect MCC of 1.000. Both Reviewers reported the honest 0.65, and the fixed one flagged the feature in 10 of 10 runs.',
    'It missed a leak that was already in the data. In NYC Taxi, payment_type gives away the tip. Keeping it moved every system from MCC 0.21 to 0.91, and nothing caught it.',
    'On Taxi the Reviewer scores lower on MCC but higher on balanced accuracy (0.569 vs 0.527 on clean data), because its retry swaps in a more balanced model. That is a trade-off, not a clear loss.',
    'Spotting bad labels is not the same as fixing them. The Reviewer flagged suspicious rows, but its safety test never showed that removing them helped, so none were removed.',
  ],
  flow: [
    { id: 'planner', label: 'Planner' },
    { id: 'eda', label: 'EDA Analyst' },
    { id: 'architect', label: 'ML Architect' },
    { id: 'reviewer', label: 'Quality Reviewer' },
    { id: 'writer', label: 'Report Writer' },
  ],
  flowCaption:
    'The Reviewer can pass the work on or send it back, up to three times. Send it to the EDA Analyst to drop bad rows or a leaky column. Send it to the ML Architect to retry the model. If a retry changes nothing, the graph stops and says so instead of looping.',
  reviewerChecks: [
    'Impossible values, such as a negative fare or an age of -9999. The limits are written by hand for each dataset.',
    'A leaked feature: one column that nearly gives away the answer, or a high score that collapses when it is removed.',
    'Rows that look mislabeled. Removed only if a nested cross-validation test shows that removing them helps.',
    'A degenerate model that says yes to almost everyone. Retried with class weights, a tuned threshold or another model.',
  ],
  f1Table: {
    title: 'Why I switched from F1 to MCC',
    note: 'About 80% of NYC Taxi rides are tipped, so a model that always answers “tipped” looks strong by F1. MCC gives it zero.',
    head: ['NYC Taxi', 'F1', 'MCC'],
    rows: [
      ['Always answers “tipped”', '0.889', '0.000'],
      ['Best real model', '0.894', '0.202'],
    ],
  },
  detectionTable: {
    title: 'Can the Reviewer find the damage?',
    note: 'The damaged rows are recorded, so the Reviewer can be scored like a detector. Precision is how many flagged rows were truly damaged. Recall is how many damaged rows it found.',
    head: ['Dataset', 'Impossible values', 'Flipped labels, fixed Reviewer', 'Flipped labels, first Reviewer'],
    rows: [
      ['Heart Disease', 'All found', 'Precision 0.41, recall 0.52', 'Precision 0.50, recall 0.30'],
      ['Amazon Reviews', 'All found', 'Precision 0.60, recall 0.54', 'None found'],
      ['NYC Taxi', 'All found', 'Precision 0.40, recall 0.29', 'None found'],
    ],
  },
  leakTable: {
    title: 'The planted leak test',
    note: 'A near-copy of the label was added as a feature on Heart Disease.',
    head: ['System', 'Reported MCC'],
    rows: [
      ['Single agent', '1.000 (fooled)'],
      ['Graph, no Reviewer', '1.000 (fooled)'],
      ['Graph + old Reviewer', 'About 0.65 (honest)'],
      ['Graph + fixed Reviewer', 'About 0.65 (honest), leak flagged in 10 of 10 runs'],
    ],
  },
  limitsTitle: 'What this does not show',
  limits: [
    'The single agent is a stand-in for a one-pass assistant. I did not run ChatGPT.',
    'Taxi and Amazon use 3 seeds and 5,000 rows, so small differences are not reliable. On Heart Disease the spread is about 0.1 MCC.',
    'The leak test uses an injected feature that is easy to spot by design.',
    'The impossible-value bounds are written by hand per dataset, and the fixed Reviewer was tuned on Heart Disease seeds only.',
    'The check for removing mislabeled rows never passed its safety test, so no labels were removed. They were only flagged.',
  flow: [
    { id: 'planner', label: 'Planner' },
    { id: 'eda', label: 'EDA Analyst' },
    { id: 'architect', label: 'ML Architect' },
    { id: 'reviewer', label: 'Quality Reviewer' },
    { id: 'writer', label: 'Report Writer' },
  ],
  flowCaption:
    'The Reviewer can pass the work on or send it back for another try, up to three times.',
  findingsIntro:
    'The short version: the Reviewer does not make the models more accurate, but it catches broken data that the other systems pass along.',
  findings: [
    'On accuracy it is mostly a tie. The gaps are inside the noise on two datasets, and the single pass is ahead on NYC Taxi.',
    'It catches problems the others miss, such as impossible values and a leaked column that makes other systems report a near-perfect score.',
    'It is better at spotting bad labels than fixing them. Removing the rows it flagged did not improve the score.',
    'It is not perfect. It missed a weaker leak, and the limits it uses for impossible values are written by hand.',
  ],
  tags: [
    'LangGraph',
    'Ollama',
    'AutoGluon',
    'scikit-learn',
    'MCC',
    'Docker',
  ],
  // Paste the published blog URL between the quotes. While it is empty the page shows "coming soon".
  blogHref: '',
}

// MCC on the held-out test set, mean over seeds, in the same order as `datasets`.
// Source: the benchmark README, results table.
  blogTitle: 'We Broke Our Data on Purpose. Here’s Who Noticed.',
}

// MCC on a clean test set, mean over 10 splits, in the same order as `datasets`.
export const benchmark = {
  metric: 'MCC',
  digits: 3,
  datasets: ['Heart Disease', 'Amazon Reviews', 'NYC Taxi'],
  systems: [
    { id: 'none', name: 'No Reviewer (single agent, same models)', short: 'No Reviewer', color: '--s2' },
    { id: 'old', name: 'Graph with the first Reviewer', short: 'Old Reviewer', color: '--s3' },
    { id: 'fixed', name: 'Graph with the fixed Reviewer', short: 'Fixed Reviewer', color: '--s1' },
  ],
  compare: { from: 'none', to: 'fixed', label: 'no Reviewer' },
  scenarios: {
    n0: {
      label: '0%',
      note: 'Clean labels. The fixed Reviewer matches no Reviewer on Heart Disease and Amazon, and scores lower on Taxi.',
      values: {
        none: [0.646, 0.587, 0.202],
        old: [0.638, 0.587, 0.172],
        fixed: [0.65, 0.587, 0.129],
    { id: 'autogluon', name: 'AutoGluon', short: 'AutoGluon', color: '--s3' },
    { id: 'single', name: 'Single pass (same models, no Reviewer)', short: 'Single pass', color: '--s2' },
    { id: 'langgraph', name: 'LangGraph with the Reviewer', short: 'LangGraph', color: '--s1' },
  ],
  compare: { from: 'single', to: 'langgraph', label: 'the single pass' },
  scenarios: {
    n0: {
      label: '0%',
      note: 'Clean labels. Heart Disease and Amazon are a tie. On Taxi the single pass leads and the Reviewer scores lower.',
      values: {
        autogluon: [0.635, 0.591, 0.206],
        single: [0.646, 0.597, 0.221],
        langgraph: [0.65, 0.597, 0.124],
      },
    },
    n5: {
      label: '5%',
      note: '5% of training labels flipped, plus impossible values.',
      values: {
        none: [0.654, 0.574, 0.206],
        old: [0.632, 0.577, 0.156],
        fixed: [0.654, 0.577, 0.156],
      note: '5% of training labels flipped, plus 2% impossible values.',
      values: {
        autogluon: [0.629, 0.597, 0.179],
        single: [0.654, 0.587, 0.222],
        langgraph: [0.654, 0.587, 0.207],
      },
    },
    n15: {
      label: '15%',
      note: '15% of training labels flipped, plus impossible values.',
      values: {
        none: [0.651, 0.545, 0.206],
        old: [0.562, 0.553, 0.157],
        fixed: [0.628, 0.553, 0.157],
      note: '15% of training labels flipped, plus 5% impossible values.',
      values: {
        autogluon: [0.6, 0.568, 0.206],
        single: [0.651, 0.549, 0.222],
        langgraph: [0.628, 0.553, 0.208],
      },
    },
    n30: {
      label: '30%',
      note: '30% of training labels flipped, plus impossible values. On Heart Disease the spread across seeds is about 0.1, so gaps at 0 to 15% noise are within the noise.',
      values: {
        none: [0.504, 0.532, 0.206],
        old: [0.443, 0.532, 0.13],
        fixed: [0.466, 0.532, 0.13],
      note: '30% of training labels flipped, plus 5% impossible values. On Heart Disease the score moves by about 0.1 between splits, so gaps this small are noise.',
      values: {
        autogluon: [0.482, 0.524, 0.16],
        single: [0.504, 0.527, 0.222],
        langgraph: [0.466, 0.527, 0.141],
      },
    },
  },
}

export const forecastingProject = {
  title: 'Forecasting stock prices with a Transformer',
  tag: 'Course project, Fall 2025',
  repo: 'https://github.com/Under-the-stars/Time-Series-Forecasting-with-Transformers-',
  blurb:
    'A Transformer built in JAX and Flax that forecasts stock prices from historical data, with Amazon’s daily prices as the worked example.',
  points: [
    'Uses self-attention to pick up patterns across time instead of looking at one day at a time.',
    'Builds time-series sequences, splits train and test, tunes hyperparameters, and forecasts several steps ahead.',
    'Evaluated with metrics like mean absolute error, plus plots of predictions against actual prices.',
    'Packaged with Docker, notebooks, and API docs so it runs the same everywhere.',
  ],
  note: 'Not financial advice. Please do not fund your retirement with a course project.',
  tags: ['JAX', 'Flax', 'Transformers', 'Time series', 'Python', 'Docker', 'Jupyter'],
}

export const contact =
  'Happy to chat about agents, data, or why your spreadsheet shouldn’t be someone’s full-time job.'
