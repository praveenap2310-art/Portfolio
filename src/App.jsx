import React, { useEffect, useRef, useState } from 'react';
import './App.css';

/* =========================================================
   NAVBAR
   ========================================================= */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="nav-logo">
        PRAVEEN S<span className="logo-dot">.</span>
      </div>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#projects">Work</a>
        <a href="#skills">Stack</a>
        <a href="#experience">XP</a>
        <a href="#contact">Contact</a>
      </div>
      <a href="mailto:praveenap2310@gmail.com" className="nav-cta">
        Hire Me
      </a>
    </nav>
  );
};

/* =========================================================
   HERO
   ========================================================= */
const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize(); // run once on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-grid" />
      <div className="hero-glow" />

      <div className="hero-body">
        <div className="hero-left">
          <h1 className="hero-hl">
            <span className="hl-row">
              <span className="hl-outline">BUILD</span>
              <span className="hl-fill">&nbsp;ING</span>
            </span>
            <span className="hl-row hl-row--indent">
              <span className="hl-fill">DIGI</span>
              <span className="hl-accent">TAL</span>
            </span>
            <span className="hl-row">
              <span className="hl-outline">EXPERI</span>
              <span className="hl-fill">ENCE</span>
            </span>
          </h1>

          <div className="hero-meta">
            <p className="hero-desc">
              Engineer designing high-performance,<br />
              scalable software systems with refined visual craftsmanship.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                View Work <span className="arr">&#x2192;</span>
              </a>
              <a href="#contact" className="btn-outline">
                Let's Talk
              </a>
            </div>
          </div>
        </div>

        {/* Mini bento in hero */}
        <div className="hero-bento">
          <div className="hb-card hb-card--img">
            <img
              src="/pic113.png"
              alt="PRAVEEN"
              className="hero-profile-img"
            />
            <div className="hb-img-tag">PRAVEEN — SWE</div>
          </div>

          <div className="hb-card hb-card--wide">
            <span className="hb-tag-line">
              Full Stack · AI
            </span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-bar" />
        <span>SCROLL</span>
      </div>
    </section>
  );
};

/* =========================================================
   TICKER
   ========================================================= */
const Ticker = () => {
  const items = [
    'React', 'Node.js', 'TypeScript', 'Python', 'Java',
  ];
  const doubled = [...items, ...items];

  return (
    <div className="ticker">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            {item}<span className="ticker-sep">&#x2014;</span>
          </span>
        ))}
      </div>
    </div>
  );
};

/* =========================================================
   ABOUT BENTO
   ========================================================= */
const About = () => (
  <section id="about" className="section section--cream">
    <div className="container">
      <div className="sec-label">01 — ABOUT</div>

      <div className="about-bento">
        {/* Big intro card */}
        <div className="ab-card ab-card--intro">
          <h2 className="ab-headline">
            I build software that<br />
            <span className="text-accent">performs at speed and</span> and<br />
            <span className="text-outline">scales effortlessly.</span>
          </h2>
          <p className="ab-body">
            Based in India. Passionate about clean architecture, AI-driven solutions, and intuitive interfaces. From concept to deployment — I handle the entire stack.
          </p>
        </div>

        {/* Skill tags cloud */}
        <div className="ab-card ab-card--tags">
          <span className="ab-tags-label">Core Beliefs</span>
          <div className="ab-tags">
            {['Performance is a product feature', 'Build with purpose', 'AI-enhanced engineering', 'Fail loud, never silently', 'Driven by data, not assumptions'].map((t, i) => (
              <span key={i} className="ab-tag">{t}</span>
            ))}
          </div>
        </div>

        {/* Location card */}
        <div className="ab-card ab-card--location">
          <span className="ab-loc-label">Location</span>
          <span className="ab-loc-val">India — IST UTC+5:30</span>
          <div className="ab-loc-dot"><span className="pulse" /></div>
        </div>
      </div>
    </div>
  </section>
);

/* =========================================================
   PROJECTS BENTO
   ========================================================= */
const projects = [
  {
    name: 'AI-CODING-MENTOR',
    type: 'Full Stack',
    year: '2024',
    desc: 'Platform to debug code and generate roadmaps with an integrated AI chatbot. Built with Node.js, Python, and FastAPI.',
    size: 'large',
    link: 'https://github.com/praveenap2310-art/AI-CODING-MENTOR',
  },
  {
    name: 'MIND MATE',
    type: 'Next.js App',
    year: '2024',
    desc: 'Mental health dashboard to track moods, manage tasks, and get media recommendations with dark/light themes.',
    size: 'medium',
    link: 'https://github.com/praveenap2310-art/MIND-MATE',
  },
  {
    name: 'Grow Wealth',
    type: 'Next.js',
    year: '2024',
    desc: 'Financial and wealth management platform bootstrapped with Next.js, optimized with Vercel.',
    size: 'medium',
    link: 'https://github.com/praveenap2310-art/Grow-Welth',
  },
];

const ProjectsGrid = () => (
  <section id="projects" className="section section--dark">
    <div className="container">
      <div className="sec-label light">02 — PROJECTS</div>

      <div className="projects-bento">
        {projects.map((p, i) => (
          <a key={i} href={p.link} target="_blank" rel="noreferrer" className={`pb-card pb-card--${p.size}`}>
            <div className="pb-top">
              <span className="pb-year">{p.year}</span>
            </div>
            <h3 className="pb-name">{p.name}</h3>
            <p className="pb-desc">{p.desc}</p>
            <div className="pb-bottom">
              <span className="pb-type">{p.type}</span>
              <span className="pb-arrow">&#x2197;</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

/* =========================================================
   SKILLS BENTO
   ========================================================= */
const skills = [
  { name: 'React', pct: 95 },
  { name: 'Node.js', pct: 91 },
  { name: 'TypeScript', pct: 88 },
  { name: 'Python', pct: 83 },
  { name: 'Java', pct: 85 },
];

const SkillsSection = () => (
  <section id="skills" className="section section--cream">
    <div className="container">
      <div className="sec-label">03 — TECHNICAL STACK</div>

      <div className="skills-bento">
        {/* Intro card takes full left column */}
        <div className="sk-intro">
          <h2 className="sk-headline">
            Precision<br />
            <span className="text-accent">Tools.</span>
          </h2>
          <p className="sk-sub">
            A carefully selected tech stack designed for scalability, performance, and long-term sustainability.
          </p>
        </div>

        {/* Skills grid */}
        <div className="sk-grid">
          {skills.map((s, i) => (
            <div key={i} className="sk-card">
              <div className="sk-row">
                <span className="sk-name">{s.name}</span>
                <span className="sk-pct">{s.pct}%</span>
              </div>
              <div className="sk-bar-bg">
                <div className="sk-bar-fill" style={{ width: `${s.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* =========================================================
   EXPERIENCE
   ========================================================= */
const experiences = [
  { role: 'Intern, CODEBIND TECHNOLOGIES', period: 'December 2024', detail: 'Gained practical experience in front-end web development through active involvement in real-time project assignments. Designed and implemented responsive user interfaces using HTML, CSS, and JavaScript, Acquired strong exposure to full-stack development practices and collaborative software development processes.' },
  { role: 'Top Tech Developers', period: 'July 2025 - Sept 2025', detail: 'Contributed to performance monitoring and technical SEO optimization efforts, achieving a 12% enhancement in key SEO and website performance indicators. Spearheaded SEO testing and validation processes to ensure compliance with search engine best practices. Analyzed and resolved technical SEO challenges, reducing crawl and system errors by 15% and strengthening overall website health and visibility.' },
];

const Experience = () => (
  <section id="experience" className="section section--dark">
    <div className="container">
      <div className="sec-label light">04 — EXPERIENCE</div>

      <div className="exp-layout">
        <h2 className="exp-title">
          Career<br />
          <span className="text-accent">Timeline.</span>
        </h2>

        <div className="exp-list">
          {experiences.map((e, i) => (
            <div key={i} className="exp-item">
              <span className="exp-num">0{i + 1}</span>
              <div className="exp-body">
                <h3 className="exp-role">{e.role}</h3>
                <span className="exp-period">{e.period}</span>
                <p className="exp-detail">{e.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* =========================================================
   ACHIEVEMENTS BENTO
   ========================================================= */
const Achievements = () => (
  <section id="achievements" className="section section--cream">
    <div className="container">
      <div className="sec-label">05 — RECOGNITION</div>

      <div className="ach-bento">
        <div className="ach-card ach-card--feat">
          <span className="ach-roman">I</span>
          <h3 className="ach-title">Web Development Itern Certificate</h3>
        </div>

        <div className="ach-card ach-card--dark">
          <span className="ach-roman">II</span>
          <h3 className="ach-title">Generative AI</h3>
        </div>

        <div className="ach-card ach-card--cta">
          <span className="ach-cta-text">Want to see full credentials?</span>
          <a href="mailto:praveenap2310@gmail.com" className="ach-link">
            Get in Touch <span className="arr">&#x2192;</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

/* =========================================================
   CONTACT
   ========================================================= */
const Contact = () => (
  <section id="contact" className="contact-section">
    <div className="contact-noise" />

    <div className="container">
      <div className="sec-label light">06 — CONTACT</div>

      <div className="contact-layout">
        <div className="contact-left">
          <h2 className="contact-hl">
            Let's Build<br />
            <span className="contact-white">Something</span><br />
            <span className="contact-outline">Remarkable.</span>
          </h2>

          <a href="mailto:praveenap2310@gmail.com" className="contact-email-btn">
            praveenap2310@gmail.com <span className="arr">&#x2197;</span>
          </a>
        </div>

        <div className="contact-right">
          <div className="contact-info-grid">
            <div className="ci-block">
              <span className="ci-label">Location</span>
              <span className="ci-val">India — IST</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Availability</span>
              <span className="ci-val">Open to Work</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Response</span>
              <span className="ci-val">Within 24hr</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Stack</span>
              <span className="ci-val">Full Stack + AI</span>
            </div>
          </div>

          <div className="contact-links">
            <a href="https://github.com/praveenap2310-art/" target="_blank" rel="noreferrer" className="cl-link">GitHub</a>
            <a href="https://www.linkedin.com/in/praveen-s-321019368/" target="_blank" rel="noreferrer" className="cl-link">LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* =========================================================
   FOOTER
   ========================================================= */
const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <span className="footer-logo">PRAVEEN S<span className="logo-dot">.</span></span>
      <span className="footer-copy">Designed and engineered with intent. 2026.</span>
      <div className="footer-links">
        <a href="https://github.com/praveenap2310-art/" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/praveen-s-321019368/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="mailto:praveenap2310@gmail.com">Email</a>
      </div>
    </div>
  </footer>
);

/* =========================================================
   APP
   ========================================================= */
function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <ProjectsGrid />
      <SkillsSection />
      <Experience />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;