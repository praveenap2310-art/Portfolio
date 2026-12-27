import React, { useEffect, useState } from 'react';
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
        <a href="#services">Services</a>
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
              SEO audits, React landing pages and full-stack builds for local businesses.<br />
              Google Analytics, Semrush and HubSpot certified — Chennai, India.
            </p>
            <div className="hero-actions">
              <a href="#services" className="btn-primary">
                View Services <span className="arr">&#x2192;</span>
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
              SEO · React · Full Stack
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
    'SEO Audit', 'React', 'GA4', 'Python', 'Java', 'Node.js',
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
            <span className="text-accent">performs at speed and</span><br />
            <span className="text-outline">scales effortlessly.</span>
          </h2>
          <p className="ab-body">
            Based in Chennai, India. BE Computer Science Engineering student at Panimalar Engineering College, graduating April 2027. I help local businesses fix website and SEO issues, and build React and full-stack products.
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
    desc: 'AI coding mentor built with Flask, React, SQLAlchemy, JWT and the Groq API.',
    size: 'large',
    link: 'https://github.com/praveenap2310-art/AI-CODING-MENTOR',
  },
  {
    name: 'MIND MATE',
    type: 'Spring Boot App',
    year: '2024',
    desc: 'AI mood tracking and recommendation system built with Spring Boot, MySQL, JWT and JPA.',
    size: 'medium',
    link: 'https://github.com/praveenap2310-art/MIND-MATE',
  },
  {
    name: 'Grow Wealth',
    type: 'Next.js',
    year: '2024',
    desc: 'Financial and wealth management web project. See GitHub for the current code and scope.',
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
  { name: 'SEO Audit', proof: 'Top Tech Developers, Jun-Aug 2025' },
  { name: 'Google Analytics (GA4)', proof: 'Google Analytics Certified, 2026' },
  { name: 'React', proof: 'AI Coding Mentor and landing pages' },
  { name: 'Python / Flask', proof: 'AI Coding Mentor backend' },
  { name: 'Java / Spring Boot', proof: 'MindMate backend' },
  { name: 'Node.js / Express', proof: 'Full-stack internship work' },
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
              </div>
              <p className="sk-proof">{s.proof}</p>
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
  { role: 'Top Tech Developers', period: 'June 2025 - August 2025', detail: 'SEO role covering technical SEO checks, page titles and metadata, local-page consistency and website-health fixes. No ranking or traffic guarantee is claimed.' },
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
          <h3 className="ach-title">Web Development Intern Certificate</h3>
        </div>

        <div className="ach-card ach-card--dark">
          <span className="ach-roman">II</span>
          <h3 className="ach-title">Google Analytics, Semrush SEO and HubSpot Digital Marketing Certified</h3>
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
   FREELANCE SERVICES / PACKAGES / PROCESS / FAQ / ENQUIRY
   ========================================================= */
const services = [
  { title: 'SEO Audit + Fixes', price: 'From ₹2,999', desc: 'Technical and local SEO audit for Chennai businesses: titles, metadata, hours/NAP consistency, branch and service pages, schema checks and a clear fix list. GA4 measurement gaps highlighted if you share view access.', points: ['Free 3-point mini-audit first', 'Clear priority fix list', 'No ranking guarantee'] },
  { title: 'React Landing Page', price: 'From ₹7,999', desc: 'Fast, mobile-first landing page for a service, course or local business, with enquiry buttons and basic SEO setup.', points: ['Responsive React build', 'Contact / WhatsApp enquiry flow', 'Basic titles and metadata'] },
  { title: 'Full-Stack Web App', price: 'Quoted by scope', desc: 'Small web apps and dashboards with React front end and Python/Flask or Java/Spring Boot backend, based on projects like AI Coding Mentor and MindMate.', points: ['Scope agreed before starting', 'Milestone updates', 'Handover notes'] },
];
const packages = [
  { name: 'Mini-Audit', price: 'Free', desc: '3 checked website issues for your business, sent by email.' },
  { name: 'SEO Audit + Priority Fixes', price: '₹2,999', desc: 'Full audit report plus agreed priority fixes. Larger fix work quoted after scope.' },
  { name: 'SEO Plus', price: '₹5,999', desc: 'Deeper audit, local/service page plan and GA4 basics review with view access.' },
  { name: 'Monthly Care', price: '₹7,999/month', desc: 'Ongoing checks and small fixes. Cancel anytime; scope agreed monthly.' },
];
const steps = [
  ['1. Enquiry', 'Send your website and goal using the form below.'],
  ['2. Mini-audit', 'You get 3 checked issues free, with no obligation.'],
  ['3. Fixed quote', 'Scope, price and timeline agreed before any paid work.'],
  ['4. Delivery', 'Fix list or build delivered with clear next steps and handover.'],
];
const faqs = [
  ['Do you guarantee rankings?', 'No. Nobody honest can guarantee Google rankings. I give checked issues, clear fixes and measurement basics.'],
  ['What do you need from me?', 'Your website URL, target city/service and main competitors if known. Never send passwords; GA4 view access only if you want that check.'],
  ['How does payment work?', 'Scope and price are agreed first. Payment terms are confirmed in writing before paid work starts.'],
  ['Who owns the work?', 'You own the delivered report and agreed website changes once paid in full.'],
];
const Services = () => (
  <section id="services" className="section section--cream">
    <div className="container">
      <div className="sec-label">SERVICES — WORK WITH ME</div>
      <h2 className="fl-headline">SEO and websites that <span className="text-accent">bring enquiries.</span></h2>
      <p className="fl-sub">Google Analytics Certified (2026), Semrush SEO Essentials and HubSpot Digital Marketing Certified. SEO work at Top Tech Developers, June-August 2025.</p>
      <div className="fl-grid">
        {services.map((x) => (
          <article key={x.title} className="fl-card">
            <span className="fl-price">{x.price}</span>
            <h3>{x.title}</h3><p>{x.desc}</p>
            <ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            <a href="#enquiry" className="fl-link">Start enquiry →</a>
          </article>
        ))}
      </div>
      <h3 className="fl-subhead">Packages</h3>
      <div className="fl-grid fl-grid--4">
        {packages.map((x) => (
          <article key={x.name} className="fl-card"><span className="fl-price">{x.price}</span><h3>{x.name}</h3><p>{x.desc}</p></article>
        ))}
      </div>
      <h3 className="fl-subhead">Process</h3>
      <div className="fl-grid fl-grid--4">
        {steps.map(([t, d]) => <article key={t} className="fl-card"><h3>{t}</h3><p>{d}</p></article>)}
      </div>
      <h3 className="fl-subhead">FAQ</h3>
      <div className="fl-faq">
        {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </div>
  </section>
);
const Enquiry = () => {
  const [form, setForm] = useState({ name: '', business: '', website: '', service: 'Free mini-audit', budget: '₹2,999', message: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const href = `mailto:praveenap2310@gmail.com?subject=${encodeURIComponent('Freelance enquiry - ' + (form.business || form.name || 'Website'))}&body=${encodeURIComponent(`Name: ${form.name}\nBusiness: ${form.business}\nWebsite: ${form.website}\nService: ${form.service}\nBudget: ${form.budget}\n\n${form.message}`)}`;
  return (
    <section id="enquiry" className="section section--dark">
      <div className="container">
        <div className="sec-label light">ENQUIRY</div>
        <h2 className="fl-headline">Get your free <span className="text-accent">3-point mini-audit.</span></h2>
        <div className="fl-form">
          <label>Name<input value={form.name} onChange={set('name')} placeholder="Your name" /></label>
          <label>Business<input value={form.business} onChange={set('business')} placeholder="Business name" /></label>
          <label>Website<input value={form.website} onChange={set('website')} placeholder="https://yourwebsite.in" /></label>
          <label>Service<select value={form.service} onChange={set('service')}><option>Free mini-audit</option><option>SEO audit + fixes</option><option>React landing page</option><option>Full-stack web app</option></select></label>
          <label>Budget<select value={form.budget} onChange={set('budget')}><option>Free mini-audit</option><option>₹2,999</option><option>₹5,999</option><option>₹7,999+</option></select></label>
          <label className="fl-wide">Message<textarea value={form.message} onChange={set('message')} placeholder="What should your website do better?" rows="4" /></label>
          <a href={href} className="btn-primary fl-wide">Send enquiry by email →</a>
          <p className="fl-note fl-wide">This opens your email app. No passwords, please. Reply within 24 hours on working days.</p>
        </div>
      </div>
    </section>
  );
};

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
              <span className="ci-val">Chennai, India — IST</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Availability</span>
              <span className="ci-val">Available for freelance projects</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Response</span>
              <span className="ci-val">Within 24hr</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Stack</span>
              <span className="ci-val">SEO + React + Full Stack</span>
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
      <Services />
      <ProjectsGrid />
      <SkillsSection />
      <Experience />
      <Achievements />
      <Enquiry />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;