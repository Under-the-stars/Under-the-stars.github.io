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
  // Resume PDF in the `public` folder. Replace the file to update it.
  resume: 'Shobha_Gupta_CV.pdf',
  email,
  links: {
    github: 'https://github.com/Under-the-stars',
    linkedin: 'https://www.linkedin.com/in/shobha-gupta-572396268/',
    email: `mailto:${email}`,
  },
}

// Blog and preprint links. Paste each URL into `href` when it is published.
// While `href` is empty the card shows "Coming soon".
export const writing = {
  title: 'Writing',
  intro: 'Where the research is written up in full.',
  items: [
    {
      kind: 'Blog post · Agent benchmark',
      title: 'We Broke Our Data on Purpose. Here’s Who Noticed.',
      blurb:
        'A plain-language walk through the benchmark: what we broke, which systems noticed, and what a reviewer agent can and cannot do.',
      href: '',
      cta: 'Read the post',
      soon: 'On Substack January 1, 2027',
    },
    {
      kind: 'ArXiv preprint · Agent benchmark',
      title: 'Preprint on benchmarking agentic reasoning for data science',
      blurb:
        'The full study, with the methods, the corrected fair-test design and all the numbers.',
      href: '',
      cta: 'Read the preprint',
      soon: 'Publishing January 6, 2027',
    },
    {
      kind: 'ArXiv preprint · Founder age study',
      title: 'Preprint on founder age and startup success',
      blurb:
        'The causal analysis of whether founder age drives startup success, with the dataset, the methods and the results.',
      href: '',
      cta: 'Read the preprint',
    },
  ],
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
        'Assembled a dataset of 2,002 founders from Crunchbase, Y Combinator and LinkedIn for a causal study of age and startup success.',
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
  repo: 'https://github.com/Under-the-stars/umd_classes/tree/UmdTask542_Causal_Analysis_of_Age_and_Startup_Success/research/Causal_Analysis_of_Age_and_Startup_Success',
  // The preprint link is set in the `writing` block at the top of this file.
  preprintHref: writing.items[2].href,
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
  text: 'The dataset now holds 2,002 founders from 1,107 companies, and every one has an estimated age at founding. The main sample is the 1,060 founders whose company has a known outcome (acquired or public versus shut down), because companies that are still active have no final outcome yet. The estimates below are causal estimates under stated assumptions. Most of their confidence intervals include zero, so we read them as suggestive.',
  countNote: 'Earlier versions of this page showed about 2,050 records. The count is now 2,002, and the shorter file is the one every estimate below uses.',
  growing: 'We are working to grow the sample in three ways. First, we are requesting a larger export of U.S. founder records from a startup database, which would add many more founders if access is granted. Second, we are looking up LinkedIn profiles for a new batch of founders so we can estimate their ages the same way. Third, we are searching for end dates for companies whose outcome is still unknown, which moves founders from “unclear” into the main sample. A larger sample is the most direct way to tighten the confidence intervals.',
  table: {
    title: 'What each hypothesis shows so far',
    note: 'Effects are changes in the chance of an exit, in percentage points. CI means 95% confidence interval.',
    head: ['Question', 'What we see', 'Verdict'],
    rows: [
      [
        'Does age matter?',
        'Founders 30 and over have about a 4 point higher chance of an exit (95% CI -5 to +12), and about 6 points in older, more settled cohorts (-2 to +16). Each extra 5 years adds about 3 points (-2 to +7).',
        'Positive, suggestive',
      ],
      [
        'Is it an inverted U?',
        'The age-squared term is not significant (p = 0.096). Only 38 founders are 40 or older, so we make no claim about older founders.',
        'Not supported',
      ],
      [
        'Does an Ivy League school help?',
        'Ivy founders are about 2 points lower (-12 to +7), and about 5 points lower in older cohorts (-14 to +7). No benefit seen.',
        'No benefit seen',
      ],
      [
        'Do master’s or PhD degrees help?',
        'Master’s or PhD founders are about 3 points higher (-5 to +10), and about 2 points higher in older cohorts (-7 to +10). No clear effect.',
        'No clear effect',
      ],
      [
        'Does the definition of success matter?',
        'Age is significant for “exit vs shut down” and for survival, but not for the other three definitions. Ivy and degrees are null in all five.',
        'Partly',
      ],
      [
        'Does relevant experience help?',
        'Experience is visible for 538 founders, but only 69 have a known prior job and outcome, and 8 have 3 or more years. Too little data to test yet.',
        'Too little data',
      ],
      [
        'Does the age mix in a team help?',
        'Across 345 teams, a 10+ year spread succeeded 65% of the time, against 63% for a 0 to 2 year spread and 53% for 3 to 9 years. Only 20 teams have a 10+ year spread.',
        'Too little data',
      ],
    ],
  },
  robustness:
    'As the dataset grew from about 600 to 2,002 founders, the age estimate settled. Every method we use points the same way: older founders do somewhat better. The intervals are wide, so we call the result suggestive. A same-batch design, which compares founders from the same Y Combinator batch, gives the same direction. E-values of 1.15 to 1.46 show how strong a hidden factor would need to be to explain the result away.',
  limits: [
    'Unmeasured founder ability could explain any of these patterns.',
    'Dropping companies that are still active could bias the age result if younger founders are more often still active.',
    'Age is estimated from graduation years, not a verified birthdate.',
    'The profile scrape kept only two schools per person, so higher degrees are undercounted.',
  ],
  next: 'Next: grow the dataset (above) and re-scrape full education and work histories so the degree and experience questions can be tested.',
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
    text: 'Models the odds of startup success as founder age changes, with controls for industry, founding period and region. It shows an association and is the starting point for the other methods. A Bayesian version and propensity-weighted checks for the Ivy and degree questions agree in direction.',
  },
  {
    title: 'Propensity score matching',
    status: 'Done',
    text: 'Pairs up companies that look alike on the confounders we measured but differ in founder age. Comparing those pairs is a fairer test than comparing everyone. Results point the same way as the other methods.',
  },
  {
    title: 'Rosenbaum bounds',
    status: 'Done',
    text: 'Matching can only account for what we measured. This check asks how strong a hidden factor would have to be to overturn the result.',
  },
  {
    title: 'G-computation, IPW and AIPW',
    status: 'Done',
    text: 'Three ways to estimate the effect of age while adjusting for sector, batch and region.',
  },
  {
    title: 'E-values and placebo tests',
    status: 'Done',
    text: 'How strong a hidden factor would need to be, and checks on outcomes age should not affect.',
  },
  {
    title: 'Same-batch matched design',
    status: 'Done',
    text: 'Compares founders from the same Y Combinator batch.',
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
  tag: 'Research with Prof. Saggese, University of Maryland, 2026',
  repo: 'https://github.com/gpsaggese/gpsaggese.github.io/tree/master/multi-agent-ds-benchmark',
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
      text: 'Trains three standard models, picks the best one by cross-validated MCC on training data only, and scores it on the held-out test set.',
    },
    {
      id: 'reviewer',
      title: 'Quality Reviewer',
      text: 'The one who says no. It drops impossible values, flags a leaked feature, flags rows that look mislabeled, and retries when the model just says yes to everyone. It can send the work back up to three times.',
    },
    {
      id: 'writer',
      title: 'Report Writer',
      text: 'Records the plan, what was fixed, the metrics and the full log.',
    },
  ],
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
    'On accuracy it is mostly a tie. On Heart Disease and Amazon Reviews the gaps are inside the noise.',
    'On NYC Taxi the Reviewer scored lower on clean data. After the first round of results I looked into why, found a flaw in its own model check, and fixed it. Details below.',
    'It catches problems the others miss, such as impossible values and a leaked column that makes other systems report a near-perfect score.',
    'It is better at spotting bad labels than fixing them. Removing the rows it flagged did not improve the score.',
    'It is not perfect. It missed a weaker leak, and the limits it uses for impossible values are written by hand.',
  ],
  fixTitle: 'What I got wrong, and how I fixed it',
  fixText: [
    'The Reviewer scored 0.124 on clean NYC Taxi data, against 0.221 for the single pass. It was lower on all 10 splits. I first assumed the data checks were at fault. They were not. On clean data they flagged nothing and removed nothing.',
    'The problem was a separate check on the model itself. It looked at test-set scores and decided the Taxi model was “degenerate”, because that model is close to always guessing the majority answer. The Reviewer then sent the work back for retries and kept the last attempt without checking whether it was better. The retries were worse, and the final report used them.',
    'The fix has two parts. The model check now uses cross-validated scores from the training set only. A retry now replaces the first model only if it is clearly better. I fixed this design before running anything new, then tested it on 10 fresh splits of each dataset that the design had never seen.',
  ],
  fixTable: {
    title: 'Fixed Reviewer vs the original Reviewer (MCC)',
    note: 'Tested on 10 fresh splits per dataset.',
    head: ['Dataset', 'Change in MCC'],
    rows: [
      ['NYC Taxi', '+0.049 (95% interval 0.031 to 0.071)'],
      ['Heart Disease', 'No change (+0.0003)'],
      ['Amazon Reviews', 'No change (0.000)'],
    ],
  },
  fixAfter:
    'So the fix recovers the loss on Taxi and does no harm on the other two.',
  fixLimitsLead: 'Some honest limits.',
  fixLimits:
    'The new splits come from the same samples of data, so this is not a test on new datasets. On Taxi and Amazon the fix mostly works by keeping the first model, not by choosing better ones. The Taxi model is close to always-positive, so Taxi tells me little about how the Reviewer handles noisy labels. After the fix the Reviewer is still about 0.005 MCC behind the single pass on Taxi and Amazon, and I don’t yet know why.',
  preprintSoon: 'Preprint in preparation (with Prof. Saggese)',
  tags: [
    'LangGraph',
    'Ollama',
    'AutoGluon',
    'scikit-learn',
    'MCC',
    'Docker',
  ],
  // Paste the published blog URL between the quotes. While it is empty the page shows "coming soon".
  blogHref: writing.items[0].href,
  preprintHref: writing.items[1].href,
  blogTitle: 'We Broke Our Data on Purpose. Here’s Who Noticed.',
}

// MCC on a clean test set, mean over 10 splits, in the same order as `datasets`.
export const benchmark = {
  metric: 'MCC',
  digits: 3,
  datasets: ['Heart Disease', 'Amazon Reviews', 'NYC Taxi'],
  systems: [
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
      note: '5% of training labels flipped, plus 2% impossible values.',
      values: {
        autogluon: [0.629, 0.597, 0.179],
        single: [0.654, 0.587, 0.222],
        langgraph: [0.654, 0.587, 0.207],
      },
    },
    n15: {
      label: '15%',
      note: '15% of training labels flipped, plus 5% impossible values.',
      values: {
        autogluon: [0.6, 0.568, 0.206],
        single: [0.651, 0.549, 0.222],
        langgraph: [0.628, 0.553, 0.208],
      },
    },
    n30: {
      label: '30%',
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
