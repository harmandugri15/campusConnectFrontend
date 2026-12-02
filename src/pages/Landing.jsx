import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MARQUEE_ITEMS = [
  'IEEE Tech Society',
  'ACM Student Chapter',
  'Robotics & AI Lab',
  'Cultural Collective',
  'Sports Council',
  'Design Guild',
  'Entrepreneurship Cell',
  'Cloud & DevOps Club',
];

const LIFECYCLE_TABS = [
  {
    id: 'discover',
    label: 'Discover',
    badge: '01',
    title: 'Find every campus event in seconds',
    description:
      'Browse Tech talks, Cultural fests, and Sports meets in one unified directory with instant search and category filtering.',
    points: [
      'Real-time search across event titles and clubs',
      'Category pills for Tech, Cultural, and Sports',
      'Live seat counts before you commit',
    ],
    ctaLabel: 'Browse Events',
    ctaTo: '/events',
  },
  {
    id: 'rsvp',
    label: 'RSVP',
    badge: '02',
    title: 'One-click seat reservation & tracking',
    description:
      'Reserve your spot or cancel anytime with instant database updates and a personal RSVP counter.',
    points: [
      'Instant RSVP toggle for logged-in students',
      'Automatic sold-out protection',
      'Dedicated event detail pages',
    ],
    ctaLabel: 'Sign In to RSVP',
    ctaTo: '/login',
  },
  {
    id: 'predict',
    label: 'Predict',
    badge: '03',
    title: 'ML-powered placement insights',
    description:
      'Test academic and project profiles against our FastAPI scikit-learn microservice with instant probability scoring.',
    points: [
      'Validated inputs for CGPA, internships, projects, and coding score',
      'Live model version reporting',
      'Built for rapid interactive exploration',
    ],
    ctaLabel: 'Open Predictor',
    ctaTo: '/predict',
  },
  {
    id: 'manage',
    label: 'Manage',
    badge: '04',
    title: 'Role-based admin event publishing',
    description:
      'Club leads and admins can publish new campus events, set seat limits, and manage listings effortlessly.',
    points: [
      'Protected admin routes with JWT authentication',
      'Instant event creation and removal',
      'Backed by PostgreSQL and Express',
    ],
    ctaLabel: 'Explore Events',
    ctaTo: '/events',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'CampusConnect turned scattered club announcements into one clean hub. Our workshop filled all 80 seats in a single afternoon.',
    author: 'Aarav Mehta',
    role: 'President, IEEE Tech Society',
  },
  {
    quote:
      'Seeing live seat counts and managing RSVPs without spreadsheets saved our cultural fest team hours of manual coordination.',
    author: 'Priya Nair',
    role: 'Coordinator, Cultural Collective',
  },
  {
    quote:
      'The Placement Predictor gives students a quick, interactive way to benchmark projects, internships, and coding prep.',
    author: 'Rohan Kulkarni',
    role: 'Final-Year CS Student',
  },
];

export default function Landing() {
  const [activeTab, setActiveTab] = useState(0);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const currentTab = LIFECYCLE_TABS[activeTab];
  const currentQuote = TESTIMONIALS[slide];

  return (
    <main className='container'>
      {/* 1. Stova-style Hero */}
      <section className='hero hero-split'>
        <div className='hero-copy'>
          <span className='hero-pill'>Powering Campus Life</span>
          <h1>Campus Events, Your Way</h1>
          <p className='hero-sub'>
            Discover workshops, reserve seats in one click, and benchmark your placement readiness
            with our live ML microservice.
          </p>
          <div className='hero-actions'>
            <Link to='/events' className='btn-primary'>Explore Events →</Link>
            <Link to='/predict' className='btn-secondary'>Placement Predictor</Link>
          </div>
        </div>

        <div className='hero-visual' aria-hidden='true'>
          <div className='hero-shape-teal' />
          <div className='hero-shape-aqua' />
          <div className='hero-float-card hero-float-top'>
            <span className='badge'>Live Feed</span>
            <strong>Tech · Cultural · Sports</strong>
            <span className='muted'>Real-time seat tracking</span>
          </div>
          <div className='hero-float-card hero-float-bottom'>
            <span className='badge'>FastAPI ML</span>
            <strong>Placement Predictor</strong>
            <span className='muted'>Instant probability score</span>
          </div>
        </div>
      </section>

      {/* 2. Scrolling Dark Teal Marquee */}
      <section className='marquee-band' aria-label='Campus organizations'>
        <div className='marquee-track'>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span className='marquee-item' key={idx}>{item}</span>
          ))}
        </div>
      </section>

      {/* 3. Interactive Lifecycle Tabs */}
      <section className='tabs-section'>
        <div className='tabs-header'>
          <span className='hero-pill'>Built for Students &amp; Clubs</span>
          <h2>One platform for every campus moment</h2>
        </div>

        <div className='tabs-bar' role='tablist'>
          {LIFECYCLE_TABS.map((tab, i) => (
            <button
              key={tab.id}
              role='tab'
              aria-selected={i === activeTab}
              className={i === activeTab ? 'tab-btn active' : 'tab-btn'}
              onClick={() => setActiveTab(i)}
            >
              <span className='tab-icon'>{tab.badge}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className='tabs-panel'>
          <div className='tabs-selectors'>
            {LIFECYCLE_TABS.map((tab, i) => (
              <button
                key={tab.id}
                className={i === activeTab ? 'selector-card active' : 'selector-card'}
                onClick={() => setActiveTab(i)}
              >
                <span>{tab.label}</span>
                <span className='selector-arrow'>→</span>
              </button>
            ))}
          </div>

          <div className='tabs-detail'>
            <h3>{currentTab.title}</h3>
            <p className='muted'>{currentTab.description}</p>
            <ul className='tabs-list'>
              {currentTab.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <Link to={currentTab.ctaTo} className='btn-primary'>{currentTab.ctaLabel} →</Link>
          </div>
        </div>
      </section>

      {/* 4. Interactive Testimonials Carousel */}
      <section className='carousel-section'>
        <div className='carousel-card'>
          <span className='quote-mark'>“</span>
          <p className='quote-text'>{currentQuote.quote}</p>
          <div className='carousel-footer'>
            <div>
              <strong>{currentQuote.author}</strong>
              <p className='muted'>{currentQuote.role}</p>
            </div>
            <div className='carousel-controls'>
              <button
                aria-label='Previous testimonial'
                className='circle-btn'
                onClick={() => setSlide((slide - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              >
                ←
              </button>
              <div className='carousel-dots'>
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Go to slide ${i + 1}`}
                    className={i === slide ? 'dot active' : 'dot'}
                    onClick={() => setSlide(i)}
                  />
                ))}
              </div>
              <button
                aria-label='Next testimonial'
                className='circle-btn'
                onClick={() => setSlide((slide + 1) % TESTIMONIALS.length)}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dark Teal Bottom CTA Banner */}
      <section className='cta-banner'>
        <div>
          <h2>Ready to see what&apos;s happening on campus?</h2>
          <p>Browse upcoming events, reserve your seat, or test the Placement Predictor.</p>
        </div>
        <Link to='/events' className='btn-white'>View Available Events →</Link>
      </section>
    </main>
  );
}
