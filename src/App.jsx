import { useEffect, useState } from 'react'
import Dag from './components/Dag.jsx'
import Pipeline from './components/Pipeline.jsx'
import RetryDemo from './components/RetryDemo.jsx'
import LightsOut from './components/LightsOut.jsx'
import CarBuild from './components/CarBuild.jsx'
import Citation from './components/Citation.jsx'
import Benchmark from './components/Benchmark.jsx'
import Flow from './components/Flow.jsx'
import DataTable from './components/DataTable.jsx'
import {
  profile,
  writing,
  hero,
  about,
  toolkit,
  toolkitNote,
  certifications,
  experience,
  retryCaption,
  researchIndex,
  paper,
  project,
  projectResult,
  pipelineSteps,
  dag,
  roles,
  methods,
  benchmarkProject,
  benchmark,
  forecastingProject,
  fun,
  carBuild,
  contact,
} from './data.js'

function Job({ job }) {
  return (
    <article className="job">
      <div className="job-head">
        <h4>{job.org}</h4>
        {job.role && <span className="job-role">{job.role}</span>}
        {job.when && <span className="job-when">{job.when}</span>}
      </div>
      <p className="quip">{job.quip}</p>
      <ul>
        {job.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </article>
  )
}

function Tags({ items, label }) {
  if (!items || items.length === 0) return null
  return (
    <ul className="tags" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

const DOTS = [
  { id: 'top', label: 'Intro' },
  { id: 'writing', label: 'Writing' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'fun', label: 'Off the clock' },
  { id: 'contact', label: 'Contact' },
]

function SideDots() {
  const [active, setActive] = useState('top')

  useEffect(() => {
    const header = document.querySelector('.site-header')
    const setHeight = () => {
      if (header) {
        document.documentElement.style.setProperty('--hh', `${header.offsetHeight}px`)
      }
    }
    setHeight()
    window.addEventListener('resize', setHeight)

    const targets = DOTS.map((d) =>
      d.id === 'top' ? document.querySelector('.hero') : document.getElementById(d.id),
    )
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = targets.indexOf(e.target)
            if (i >= 0) setActive(DOTS[i].id)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    targets.forEach((t) => t && io.observe(t))
    return () => {
      window.removeEventListener('resize', setHeight)
      io.disconnect()
    }
  }, [])

  return (
    <nav className="dots" aria-label="Jump to section">
      {DOTS.map((d) => (
        <a
          key={d.id}
          href={`#${d.id}`}
          className={active === d.id ? 'active' : ''}
          aria-label={d.label}
          aria-current={active === d.id ? 'true' : undefined}
        >
          <span>{d.label}</span>
        </a>
      ))}
    </nav>
  )
}

export default function App() {
  return (
    <>
      <SideDots />
      <header className="site-header">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <nav aria-label="Sections">
          <a href="#writing">Writing</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#research">Research</a>
          <a href="#fun">Off the clock</a>
          <a href="#contact">Contact</a>
          <a
            className="nav-resume"
            href={`${import.meta.env.BASE_URL}${profile.resume}`}
            target="_blank"
            rel="noopener"
          >
            Resume
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <h1>{hero.headline}</h1>
          <p className="lede">{hero.subline}</p>
          <p className="meta">{hero.intro}</p>
          <p className="cta-row">
            <a className="btn primary" href="#retry">
              Watch an agent retry
            </a>
            <a className="btn" href="#research">
              Read the research
            </a>
            <a className="btn" href="#fun">
              Skip to the fun part
            </a>
          </p>
        </section>

        <section id="writing" className="block">
          <h2>{writing.title}</h2>
          <p className="intro">{writing.intro}</p>
          <div className="writing-grid">
            {writing.items.map((w) => (
              <article key={w.title} className="writing-card">
                <p className="writing-kind">{w.kind}</p>
                <h3>{w.title}</h3>
                <p>{w.blurb}</p>
                {w.href ? (
                  <a className="btn primary" href={w.href} target="_blank" rel="noopener">
                    {w.cta}
                  </a>
                ) : (
                  <span className="soon">{w.soon || 'Coming soon'}</span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="block">
          <h2>The short version</h2>
          <div className={`about-wrap${profile.photo ? ' has-photo' : ''}`}>
            {profile.photo && (
              <img
                className="portrait"
                src={`${import.meta.env.BASE_URL}${profile.photo}`}
                alt={profile.photoAlt}
              />
            )}
            <div className="prose">
              {about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <h3 className="mini">Toolkit</h3>
          <Tags items={toolkit} label="Toolkit" />
          <p className="muted note">{toolkitNote}</p>
          <h3 className="mini">Certified</h3>
          <Tags items={certifications} label="Certifications" />
        </section>

        <section id="experience" className="block">
          <h2>Where I’ve been useful</h2>
          <h3 className="group">Right now</h3>
          <div className="jobs">
            {experience.now.map((j) => (
              <Job key={j.org} job={j} />
            ))}
          </div>

          <div id="retry" className="sub">
            <h3>Watch an agent retry</h3>
            <p className="intro">
              Here is the idea behind my pipeline in thirty seconds. Work goes
              in, a strict schema checks it, and anything that fails goes back
              instead of slipping through.
            </p>
            <RetryDemo caption={retryCaption} />
          </div>

          <h3 className="group">Before that</h3>
          <div className="jobs">
            {experience.before.map((j) => (
              <Job key={j.org} job={j} />
            ))}
          </div>
        </section>

        <section id="research" className="block">
          <div className="slide-head">
            <h2>Research, with citations</h2>
            <ul className="research-index" aria-label="Jump to a project">
              {researchIndex.map((r) => (
                <li key={r.href}>
                  <a href={r.href}>{r.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div id="paper" className="sub first">
            <h3>{paper.heading}</h3>
            <p className="intro">{paper.blurb}</p>
            <div className="paper">
              <p className="paper-title">{paper.title}</p>
              <p className="muted">{paper.venue}</p>
              <Tags items={paper.keywords} label="Keywords" />
              <p className="paper-link">
                <a href={paper.doi}>Read the paper on IEEE Xplore</a>
              </p>
              <Citation text={paper.citation} />
            </div>
          </div>

          <div id="founder-age" className="sub">
            <h3>{project.question}</h3>
            <p className="intro">
              {project.summary} It runs {project.period}, remotely.
            </p>

            <h4 className="minor">How we think about it</h4>
            <p className="intro">
              Age and success could be linked for reasons that have nothing to
              do with age itself. The causal diagram is how the team keeps
              those reasons apart. Click any box to see what it is and how it
              is treated.
            </p>
            <Dag dag={dag} roles={roles} />

            <h4 className="minor">Building the dataset</h4>
            <p className="intro">
              The analysis needs one clean row per founder, with a known
              outcome for each company. Getting there took six steps. Click
              through them to see the numbers.
            </p>
            <Pipeline steps={pipelineSteps} name="dataset" label="Dataset steps" />

            <h4 className="minor">{projectResult.title}</h4>
            <p className="intro">{projectResult.text}</p>
            <p className="intro">{projectResult.countNote}</p>
            <p className="intro">{projectResult.growing}</p>
            <DataTable {...projectResult.table} />
            <p className="intro">{projectResult.robustness}</p>
            <h5 className="minor">What could still be wrong</h5>
            <ul className="plain-list">
              {projectResult.limits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p className="muted small">
              {projectResult.next} {projectResult.asOf}.
            </p>

            <h4 className="minor">How we test it</h4>
            <p className="intro">
              The analysis is done. We estimate the effect with several
              methods that should agree if the result is real, then check how
              a hidden factor could change it.
            </p>
            <div className="methods">
              {methods.map((m) => (
                <article key={m.title} className="method">
                  <h5>
                    {m.title}
                    <span className="status">{m.status}</span>
                  </h5>
                  <p>{m.text}</p>
                </article>
              ))}
            </div>
            <Tags items={project.tags} label="Research skills and tools" />
            <p className="paper-link">
              <a href={project.repo}>See the code on GitHub</a>
              {' · '}
              {project.preprintHref ? (
                <a href={project.preprintHref}>Read the preprint</a>
              ) : (
                <span className="muted">Preprint coming soon</span>
              )}
            </p>
          </div>

          <div id="benchmark" className="sub">
            <h3>{benchmarkProject.title}</h3>
            <p className="muted project-tag">{benchmarkProject.tag}</p>
            <p className="intro">{benchmarkProject.blurb}</p>

            <h4 className="minor">What I wanted to know</h4>
            <ul className="plain-list">
              {benchmarkProject.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>

            <h4 className="minor">The five agents</h4>
            <p className="intro">{benchmarkProject.agentsIntro}</p>
            <Flow
              steps={benchmarkProject.flow}
              caption={benchmarkProject.flowCaption}
            />
            <Pipeline
              steps={benchmarkProject.agents}
              name="agents"
              label="Agents in order"
            />

            <h4 className="minor">Head to head</h4>
            <p className="intro">{benchmarkProject.datasetsNote}</p>
            <Benchmark data={benchmark} />
            <DataTable
              title="Full results table"
              note="MCC on the held-out test set, mean over seeds 0 to 9. This is the original Reviewer. The fix is described below and was tested on different splits. Single agent and graph without a Reviewer use the same models on the same data, so they score the same."
              head={['Dataset', 'Labels flipped', ...benchmark.systems.map((s) => s.short)]}
              rows={benchmark.datasets.flatMap((d, i) =>
                Object.values(benchmark.scenarios).map((sc) => [
                  d,
                  sc.label,
                  ...benchmark.systems.map((s) =>
                    sc.values[s.id][i].toFixed(benchmark.digits),
                  ),
                ]),
              )}
            />

            <h4 className="minor">What I found</h4>
            <p className="intro">{benchmarkProject.findingsIntro}</p>
            <ul className="plain-list">
              {benchmarkProject.findings.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <h4 className="minor">{benchmarkProject.fixTitle}</h4>
            {benchmarkProject.fixText.map((t) => (
              <p className="intro" key={t}>
                {t}
              </p>
            ))}
            <DataTable {...benchmarkProject.fixTable} />
            <p className="intro">{benchmarkProject.fixAfter}</p>
            <p className="intro">
              <strong>{benchmarkProject.fixLimitsLead}</strong>{' '}
              {benchmarkProject.fixLimits}
            </p>

            <Tags items={benchmarkProject.tags} label="Tools used" />
            <p className="paper-link">
              <a href={benchmarkProject.repo}>See the code on GitHub</a>
              {' · '}
              {benchmarkProject.blogHref ? (
                <a href={benchmarkProject.blogHref}>Read the blog post</a>
              ) : (
                <span className="muted">
                  Blog post coming soon: “{benchmarkProject.blogTitle}”
                </span>
              )}
              {' · '}
              {benchmarkProject.preprintHref ? (
                <a href={benchmarkProject.preprintHref}>Read the preprint</a>
              ) : (
                <span className="muted">{benchmarkProject.preprintSoon}</span>
              )}
            </p>
          </div>

          <div id="forecasting" className="sub">
            <h3>{forecastingProject.title}</h3>
            <p className="muted project-tag">{forecastingProject.tag}</p>
            <p className="intro">{forecastingProject.blurb}</p>
            <ul className="plain-list">
              {forecastingProject.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="muted">{forecastingProject.note}</p>
            <Tags items={forecastingProject.tags} label="Tools used" />
            <p className="paper-link">
              <a href={forecastingProject.repo}>See the code on GitHub</a>
            </p>
          </div>
        </section>

        <section id="fun" className="block">
          <div className="slide-head">
            <h2>{fun.heading}</h2>
            <p className="intro">{fun.intro}</p>
          </div>

          <div className="fun-grid">
            <article className="fun-block">
              <h3>{fun.anime.title}</h3>
              <p>{fun.anime.text}</p>
              <Tags items={fun.anime.favorites} label="Favorites" />
              <img
                className="anime-wide"
                src={`${import.meta.env.BASE_URL}${fun.anime.wideImage.src}`}
                alt={fun.anime.wideImage.alt}
              />
              <div className="fun-imgs">
                {fun.anime.images.map((im) => (
                  <img
                    key={im.src}
                    className="fun-img"
                    src={`${import.meta.env.BASE_URL}${im.src}`}
                    alt={im.alt}
                  />
                ))}
              </div>
            </article>

            <article className="fun-block">
              <h3>{fun.f1.title}</h3>
              <p>{fun.f1.text}</p>
              <Tags items={fun.f1.favorites} label="Favorites" />
              <LightsOut>
                {fun.f1.image && (
                  <img
                    className="lights-img"
                    src={`${import.meta.env.BASE_URL}${fun.f1.image}`}
                    alt={fun.f1.imageAlt}
                  />
                )}
              </LightsOut>
              <div className="senna">
                <h4>{fun.f1.quotesTitle}</h4>
                {fun.f1.quotes.map((q) => (
                  <blockquote key={q}>
                    <p>“{q}”</p>
                    <cite>{fun.f1.quoteBy}</cite>
                  </blockquote>
                ))}
                <p className="senna-note">{fun.f1.quoteNote}</p>
              </div>
            </article>

            <article className="fun-block">
              <h3>{fun.cars.title}</h3>
              <p>{fun.cars.text}</p>
              {fun.cars.image && (
                <img
                  className="car-img"
                  src={`${import.meta.env.BASE_URL}${fun.cars.image}`}
                  alt={fun.cars.imageAlt}
                />
              )}
              <CarBuild stages={carBuild} />
            </article>
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <h2>Say hello</h2>
        <p>{contact}</p>
        <p className="links">
          <a href={profile.links.email}>{profile.email}</a>
          <a href={profile.links.linkedin}>LinkedIn</a>
          <a href={profile.links.github}>GitHub</a>
          <a href={`${import.meta.env.BASE_URL}${profile.resume}`} target="_blank" rel="noopener">
            Resume (PDF)
          </a>
        </p>
      </footer>
    </>
  )
}
