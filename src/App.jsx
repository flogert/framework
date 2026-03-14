import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const heroMetrics = [
  { value: '2 hrs', label: 'Setup to Live', detail: 'Average first deploy' },
  { value: '60%', label: 'Infra Savings', detail: 'Median cost reduction' },
  { value: '99.9%', label: 'Uptime SLA', detail: '30-day rolling average' },
]

const workCards = [
  {
    id: 'work-neural',
    eyebrow: 'Featured Product',
    title: 'Neural Core',
    body: 'Watches system behavior in real time and helps your team act before small issues become outages.',
    points: ['Operational visibility', 'Decision support', 'Incident prioritization'],
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    alt: 'Laptop showing software development interface on a desk.',
  },
  {
    id: 'work-architecture',
    eyebrow: 'Architecture System',
    title: 'Framework Suite',
    body: 'Composable tools for architecture, delivery, and protection — built around how startup teams actually work.',
    points: ['Composable services', 'Shared operating model', 'Clear rollout controls'],
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    alt: 'Rows of illuminated servers in a modern data center.',
  },
  {
    id: 'work-beta',
    eyebrow: 'Early Access',
    title: 'Core Beta',
    body: 'Guided release track for validating automated scaling and resilience before you go wide.',
    points: ['Pilot roadmap', 'Performance baselines', 'Security checkpoints'],
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    alt: 'Team collaborating around a table with laptops and digital tools.',
  },
]

const services = [
  {
    id: '01',
    title: 'Neural Network',
    body: 'Self-learning layer that surfaces production issues before they compound.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=70',
    alt: 'Abstract AI neural network visualization with glowing interconnected nodes.',
  },
  {
    id: '02',
    title: 'Design Intelligence',
    body: 'Architecture maps shaped around real constraints — so teams ship and iterate without rework.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=70',
    alt: 'Global technology network grid from above.',
  },
  {
    id: '03',
    title: 'Security AI',
    body: 'Adaptive threat controls that keep pace with changing traffic and attack patterns.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=70',
    alt: 'Cybersecurity concept with digital lock and data streams.',
  },
  {
    id: '04',
    title: 'Smart Scale',
    body: 'Capacity and cost tooling that adjusts to demand with minimal manual input.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=70',
    alt: 'Analytics growth dashboard on a monitor.',
  },
]

const processSteps = [
  {
    id: '01',
    title: 'Smart Connect',
    body: 'Map the stack, align observability, and create a usable baseline — fast.',
    stat: '30 sec average setup',
  },
  {
    id: '02',
    title: 'Design Blueprint',
    body: 'Turn dependencies and operating rules into a system model your team can actually run.',
    stat: 'Same-day architecture pass',
  },
  {
    id: '03',
    title: 'Live Optimize',
    body: 'Shared signals so engineering, product, and ops improve against the same data.',
    stat: 'Rolling performance reviews',
  },
  {
    id: '04',
    title: 'Auto Guard',
    body: 'Threat controls that evolve as traffic patterns and attack surfaces change.',
    stat: 'Under 10 sec threat response',
  },
]

const analyticsCities = [
  { name: 'Amsterdam', score: 'Enhanced', delta: '24ms to 11ms' },
  { name: 'New York', score: 'Optimized', delta: '37ms to 19ms' },
  { name: 'Dubai', score: 'Scaling', delta: 'Adaptive routing' },
]

const faqItems = [
  {
    id: 'faq-implementation',
    question: 'How long does implementation take?',
    answer:
      'Most teams start with an architecture pass, then phase rollout by environment. Timeline depends on the number of services and integrations — typically days, not months.',
  },
  {
    id: 'faq-security',
    question: 'How does Framework handle security and compliance?',
    answer:
      'Security is built into the operating model: access review, observability, adaptive controls, and traceability. Compliance support without slowing down delivery.',
  },
  {
    id: 'faq-integration',
    question: 'Can Framework work with an existing stack?',
    answer:
      'Yes — designed for integration, not replacement. We map current tools, identify overlaps, and create a path that improves visibility without a full rebuild on day one.',
  },
  {
    id: 'faq-support',
    question: 'What support do teams receive after launch?',
    answer:
      'Rollout guidance, performance reviews, operational tuning, and clear escalation paths. The goal is continuous improvement, not a one-time handoff.',
  },
]

const navItems = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#footer' },
]

function App() {
  const reduceMotion = useReducedMotion()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openFaqs, setOpenFaqs] = useState(new Set([faqItems[0].id]))

  const buttonMotion = reduceMotion
    ? {}
    : {
        whileHover: { y: -3, scale: 1.02 },
        whileTap: { scale: 0.98 },
        transition: { type: 'spring', stiffness: 320, damping: 22 },
      }

  const toggleFaq = (faqId) => {
    setOpenFaqs((current) => {
      const next = new Set(current)
      if (next.has(faqId)) next.delete(faqId)
      else next.add(faqId)
      return next
    })
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <div className="page-shell">
      <a href="#top" className="skip-link">Skip to main content</a>
      <div className="page-noise" aria-hidden="true" />
      <div className="ambient ambient-left" aria-hidden="true" />
      <div className="ambient ambient-right" aria-hidden="true" />

      <header className="site-nav">
        <a className="nav-brand" href="#top" aria-label="Framework homepage">
          <span className="nav-mark" aria-hidden="true" />
          <span>framework</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <span className="nav-sep" aria-hidden="true" />

        <div className="nav-actions">
          <a className="nav-login" href="#footer">Log in</a>
          <motion.a className="nav-cta" href="#footer" {...buttonMotion}>
            Get early access
          </motion.a>

          <button
            type="button"
            className="burger-button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen ? (
            <motion.nav
              id="mobile-navigation"
              className="mobile-menu"
              aria-label="Mobile navigation"
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {navItems.map((item) => (
                <a key={item.label} href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              ))}
              <motion.a className="primary-action mobile-menu-cta" href="#footer" onClick={closeMenu} {...buttonMotion}>
                Get early access
              </motion.a>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      <main className="layout" id="top">
        <section className="panel hero-panel" aria-labelledby="hero-title">
          <aside className="side-label" aria-hidden="true">
            <span>framework</span>
          </aside>

          <div className="hero-copy">
            <div className="hero-badge" aria-label="Social proof">
              <span className="badge-dot" aria-hidden="true" />
              <span>Trusted by 200+ early-stage teams</span>
            </div>
            <h1 id="hero-title">
              Powered by AI.<br /><span>Built on neural.</span>
            </h1>
            <p className="lede">
              Framework gives startup teams production-grade infrastructure,
              observability, and AI-driven performance tools — without the
              enterprise complexity or the big-company price tag.
            </p>

            <div className="hero-actions" aria-label="Hero actions">
              <motion.a className="primary-action" href="#footer" {...buttonMotion}>
                Get early access &mdash; it&apos;s free
              </motion.a>
              <motion.a className="secondary-action" href="#services" {...buttonMotion}>
                See how it works
              </motion.a>
            </div>

            <div className="trust-row" aria-label="Used by teams from">
              <span className="trust-label">Used by teams from</span>
              <div className="trust-logos">
                {['YC', 'Stripe Atlas', 'AWS Activate', 'Notion', 'Linear'].map((name) => (
                  <span key={name} className="trust-logo">{name}</span>
                ))}
              </div>
            </div>

            <div className="metric-row" aria-label="Key performance metrics">
              {heroMetrics.map((metric) => (
                <article
                  className="metric-card interactive-surface"
                  key={metric.label}
                  aria-label={`${metric.value} — ${metric.label}: ${metric.detail}`}
                >
                  <strong aria-hidden="true">{metric.value}</strong>
                  <span>{metric.label}</span>
                  <small>{metric.detail}</small>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual-grid">
            <article className="hero-media-card interactive-surface hero-media-card-large">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80"
                alt="Engineers working with advanced monitoring and development tools."
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <div className="media-overlay">
                <p className="mini-label">Platform Overview</p>
                <h2>Production-grade infrastructure that moves at startup speed.</h2>
              </div>
            </article>

            <article className="hero-insight-card interactive-surface">
              <p className="mini-label">Launch Readiness</p>
              <strong>Go from repo to production in under two hours.</strong>
              <p>Stop duct-taping monitoring tools. Get one clear operator view your whole team can act on from day one.</p>
            </article>

            <article className="hero-insight-card interactive-surface with-image">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"
                alt="Analytics dashboard on a display showing business and system data."
                loading="lazy"
                decoding="async"
              />
              <div>
                <p className="mini-label">Performance Signals</p>
                <strong>Know what&apos;s slowing you down before your users do.</strong>
              </div>
            </article>
          </div>
        </section>

        <section className="panel solutions-panel" id="solutions" aria-labelledby="solutions-title">
          <aside className="side-label dimmed" aria-hidden="true">
            <span>framework</span>
          </aside>

          <div className="section-heading">
            <p className="eyebrow">Section 01</p>
            <div>
              <h2 id="solutions-title">Solutions</h2>
              <p>Ship faster, cost less, stay reliable — everything a growing startup needs in one place.</p>
            </div>
          </div>

          <div className="story-grid">
            {workCards.map((item) => (
              <article className="story-card interactive-surface" key={item.id}>
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" className="story-image" />
                <p className="mini-label">{item.eyebrow}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <ul className="card-points" aria-label={`${item.title} highlights`}>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <motion.a className="secondary-action card-action" href="#footer" {...buttonMotion}>
                  Explore Further
                </motion.a>
              </article>
            ))}
          </div>
        </section>

        <section className="panel services-panel" id="services" aria-labelledby="services-title">
          <aside className="side-label dimmed" aria-hidden="true">
            <span>framework</span>
          </aside>

          <div className="section-heading">
            <p className="eyebrow">Section 02</p>
            <div>
              <h2 id="services-title">Services</h2>
              <p>Four focused capabilities, zero tooling chaos.</p>
            </div>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <article
                className={`service-card interactive-surface ${index === 0 ? 'accent' : ''}`}
                key={service.id}
              >
                {service.image ? (
                  <img src={service.image} alt={service.alt} loading="lazy" decoding="async" className="service-card-img" />
                ) : (
                  <div className="service-art" aria-hidden="true" />
                )}
                <div className="service-index">{service.id}</div>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            ))}

            <article className="service-card narrative-card narrative-wide interactive-surface">
              <p className="mini-label">Core Delivery Model</p>
              <h3>Four capabilities. Zero overlap.</h3>
              <p>No enterprise bloat. No six-month onboarding. Just what your team needs to ship confidently and scale without drama.</p>
              <motion.a className="primary-action card-action" href="#process" {...buttonMotion}>
                See the process
              </motion.a>
            </article>
          </div>
        </section>

        <section className="panel process-panel" id="process" aria-labelledby="process-title">
          <aside className="side-label dimmed" aria-hidden="true">
            <span>framework</span>
          </aside>

          <div className="section-heading">
            <p className="eyebrow">Section 03</p>
            <div>
              <h2 id="process-title">Process</h2>
              <p>First connect to full production coverage — no dedicated DevOps hire required.</p>
            </div>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => (
              <article className="process-card interactive-surface" key={step.id}>
                <div className="service-index">{step.id}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <p className="process-meta">{step.stat}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="panel analytics-panel" id="analytics" aria-labelledby="analytics-title">
          <aside className="side-label dimmed" aria-hidden="true">
            <span>framework</span>
          </aside>

          <div className="section-heading analytics-heading">
            <p className="eyebrow">Section 04</p>
            <div>
              <h2 id="analytics-title">Analytics</h2>
              <p>Real-time signals, capacity insights, and global status — one operator view.</p>
            </div>
          </div>

          <div className="analytics-grid">
            <article className="dashboard-card interactive-surface analytics-highlight" aria-label="AI powered analytics overview">
              <p className="mini-label">AI Powered Analytics</p>
              <div className="analytics-image-frame">
                <img
                  src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80"
                  alt="Large display with engineering metrics and charts."
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <dl className="monitor-foot">
                <div>
                  <dt className="monitor-foot-label">Optimal</dt>
                  <dd><strong>66%</strong></dd>
                </div>
                <div>
                  <dt className="monitor-foot-label">Stable</dt>
                  <dd><strong>25%</strong></dd>
                </div>
                <div>
                  <dt className="monitor-foot-label">Issues</dt>
                  <dd><strong>9%</strong></dd>
                </div>
              </dl>
            </article>

            <article className="dashboard-card interactive-surface radial-card" aria-label="System health: 66% optimal load">
              <p className="mini-label">System Health</p>
              <div className="radial-chart" role="img" aria-label="Radial chart showing 66% optimal system load" />
              <p className="chart-caption">Balanced system load with visible room for optimization.</p>
            </article>

            <article className="dashboard-card interactive-surface city-card" aria-label="Global system status by region">
              <p className="mini-label">Global System Status</p>
              <div className="city-grid" role="list" aria-label="Regional performance">
                {analyticsCities.map((city) => (
                  <div
                    key={city.name}
                    role="listitem"
                    aria-label={`${city.name}: ${city.score}, ${city.delta}`}
                  >
                    <strong>{city.name}</strong>
                    <span className="city-score">{city.score}</span>
                    <span className="city-delta">{city.delta}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="dashboard-card interactive-surface chart-card" aria-label="Response time optimization metrics">
              <p className="mini-label">Response Time Optimization</p>
              <div className="line-chart" role="img" aria-label="Line chart showing response time improvement trend">
                <svg viewBox="0 0 320 160" role="presentation" focusable="false">
                  <path d="M10 130 C60 120, 70 100, 110 102 S180 40, 220 58 S280 26, 310 34" />
                </svg>
              </div>
              <dl className="chart-stats">
                <div>
                  <dt className="chart-stats-label">Current performance</dt>
                  <dd><strong>97%</strong></dd>
                </div>
                <div>
                  <dt className="chart-stats-label">Signal stability</dt>
                  <dd><strong>51%</strong></dd>
                </div>
              </dl>
            </article>

            <article className="dashboard-card interactive-surface bars-card">
              <p className="mini-label">System Evolution</p>
              <div className="bar-chart" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="bar-labels">
                <span>Integration</span>
                <span>Efficiency</span>
                <span>Security</span>
                <span>Scaling</span>
                <span>Uptime</span>
              </div>
            </article>

            <article className="dashboard-card interactive-surface summary-card" aria-label="Core capacity: 99.6% operational coverage">
              <p className="mini-label">Core Capacity</p>
              <strong aria-label="99.6 percent">99.6%</strong>
              <span>Operational coverage</span>
            </article>
          </div>
        </section>

        <section className="panel faq-panel" id="faq" aria-labelledby="faq-title">
          <aside className="side-label dimmed" aria-hidden="true">
            <span>framework</span>
          </aside>

          <div className="section-heading">
            <p className="eyebrow">Section 05</p>
            <div>
              <h2 id="faq-title">Questions &amp; Answers</h2>
              <p>Common questions from teams evaluating Framework.</p>
            </div>
          </div>

          <div className="faq-grid">
            {faqItems.map((faq) => {
              const isOpen = openFaqs.has(faq.id)

              return (
                <article className={`faq-card interactive-surface ${isOpen ? 'open' : ''}`} key={faq.id}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    id={`${faq.id}-trigger`}
                    onClick={() => toggleFaq(faq.id)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '-' : '+'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`${faq.id}-panel`}
                        role="region"
                        aria-labelledby={`${faq.id}-trigger`}
                        className="faq-content"
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="footer-brand-block">
          <p className="eyebrow">Section 06</p>
          <h2>Contact</h2>
          <p className="footer-copy">
            Framework is built for startup teams that need to move fast without
            breaking things. If you want production-grade infrastructure without
            the enterprise overhead, let&apos;s talk.
          </p>
          <div className="footer-actions">
            <motion.a className="primary-action" href="mailto:hello@framework.design" {...buttonMotion}>
              Contact Framework
            </motion.a>
            <motion.a className="secondary-action" href="#top" {...buttonMotion}>
              Back to top
            </motion.a>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <p className="footer-title">Navigation</p>
            {navItems.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div>
            <p className="footer-title">Contact</p>
            <a href="mailto:hello@framework.design">hello@framework.design</a>
            <a href="tel:+14152402184">+1 (415) 240-2184</a>
            <span>Amsterdam, Netherlands</span>
          </div>

          <div>
            <p className="footer-title">What We Offer</p>
            <span>AI systems built for scale</span>
            <span>Real-time optimization</span>
            <span>Global infrastructure strategy</span>
            <span>Operational design and delivery</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
