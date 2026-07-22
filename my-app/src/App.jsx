import React, { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  DATA — from Siva's resume                                          */
/* ------------------------------------------------------------------ */

const PROFILE = {
  name: "Siva Kumari Ganganaboina",
  first: "Siva Kumari",
  last: "Ganganaboina",
  title: "Frontend Developer",
  tagline:
    "I build clean, dependable interfaces — and I think about problems the way I think about algorithms: one logical step at a time.",
  phone: "+91 9701981724",
  email: "ganganagaboinasiva@gmail.com",
  linkedin: "https://www.linkedin.com/in/sivakumari-ganganaboina-742225272/",
};

const OBJECTIVE =
  "I'm passionate about algorithmic problem-solving, with a strong foundation in data structures and hands-on experience in full-stack development. I'm eager to keep contributing to real-world platforms — using Python, Django, and modern web tools — that make everyday systems simpler and more useful.";

const SKILLS = [
  { group: "Languages", items: ["Python"] },
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "Bootstrap", "React.js"] },
  { group: "Backend & Database", items: ["Django", "SQL"] },
  { group: "Process", items: ["Agile", "SDLC", "V-Model", "Waterfall"] },
  { group: "Tools", items: ["Git", "VS Code"] },
];

const EXPERIENCE = [
  {
    role: "Software Developer",
    org: "Brain Serve Pvt Ltd",
    period: "Sep 2025 — Present",
    points: [
      "Building Operation Yuva Sankalp (OYS) — a centralized career ecosystem — including an automated Resume Builder and a real-time Alerts Hub.",
      "Engineering the OYS Blood Bank Management System, a prompt-driven donor-recipient matching tool for real-time logistics during emergencies.",
    ],
  },
  {
    role: "Frontend Developer",
    org: "SJ Soft Solutions",
    period: "Aug 2024 — Aug 2025",
    points: [
      "Engineered a responsive e-commerce web app with HTML, CSS, JavaScript and Bootstrap — product listings, cart, and order storage end to end.",
    ],
  },
];

const PROJECTS = [
  {
    title: "OYS Career Toolkit",
    tag: "Career Ecosystem",
    description:
      "A centralized digital platform bridging education and employment — an automated Resume Builder, a real-time Alerts Hub, and an interactive E-Library, with careful frontend–backend integration and accessible UI.",
    stack: ["React.js", "JavaScript", "UI/UX"],
  },
  {
    title: "OYS Blood Bank Management System",
    tag: "Emergency Response",
    description:
      "A prompt-engineered system tracking donor registration and availability across all eight blood groups — structured workflows automate donor-recipient matching when minutes matter.",
    stack: ["System Design", "Data Validation"],
  },
  {
    title: "E-Commerce Storefront",
    tag: "SJ Soft Solutions",
    description:
      "A responsive shopping experience — product listings, a persistent cart, and order storage — built to feel quick and dependable on any screen.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  },
];

const EDUCATION = [
  { degree: "B.Tech, Electronics & Communication Engineering", school: "Bapatla Women's Engineering College", year: "2024" },
  { degree: "Intermediate (MPC)", school: "Vasavi Jr College", year: "2020" },
  { degree: "SSC", school: "Z.P. High School", year: "2018" },
];

/* ------------------------------------------------------------------ */
/*  STYLES — vivid, animated, self-contained                           */
/* ------------------------------------------------------------------ */

const STYLES = `
:root {
  --bg: #100B22;
  --surface: #180F30;
  --border: rgba(255,255,255,0.09);
  --text: #F5F3FF;
  --text-dim: #B3A9D4;

  --purple: #A855F7;
  --pink: #EC4899;
  --amber: #FBBF24;
  --cyan: #22D3EE;
  --green: #34D399;

  --grad: linear-gradient(120deg, var(--purple), var(--pink) 45%, var(--amber) 80%);
  --grad-cool: linear-gradient(120deg, var(--cyan), var(--purple));

  --font-display: "Sora", "Segoe UI", sans-serif;
  --font-body: "Inter", "Segoe UI", sans-serif;
  --font-mono: "IBM Plex Mono", "Courier New", monospace;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--bg); color: var(--text); font-family: var(--font-body); }
.app { overflow-x: hidden; position: relative; }
.mono { font-family: var(--font-mono); letter-spacing: 0.01em; }

.grad-text {
  background: var(--grad);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: gradShift 6s ease infinite;
}

@keyframes gradShift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important; scroll-behavior: auto !important; }
}

/* ---------- AMBIENT BLOBS ---------- */
.blob {
  position: absolute; border-radius: 50%; filter: blur(70px); z-index: 0;
  opacity: 0.55; pointer-events: none;
}
.blob-1 { width: 420px; height: 420px; background: var(--purple); top: -120px; left: -100px; animation: float1 16s ease-in-out infinite; }
.blob-2 { width: 380px; height: 380px; background: var(--pink); top: 120px; right: -140px; animation: float2 18s ease-in-out infinite; }
.blob-3 { width: 320px; height: 320px; background: var(--cyan); bottom: -140px; left: 30%; animation: float3 20s ease-in-out infinite; }

@keyframes float1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(60px,40px) scale(1.15); } }
@keyframes float2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-50px,60px) scale(1.1); } }
@keyframes float3 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-50px) scale(1.2); } }

/* ---------- NAV ---------- */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 50;
  display: flex; align-items: center; justify-content: space-between;
  padding: 24px 6vw; transition: all 0.3s ease;
}
.nav-scrolled {
  background: rgba(16, 11, 34, 0.75); backdrop-filter: blur(12px);
  padding: 14px 6vw; border-bottom: 1px solid var(--border);
}
.nav-logo { font-weight: 700; text-decoration: none; font-family: var(--font-display); font-size: 1.05rem; }
.nav-links { display: flex; gap: 2.2rem; }
.nav-links a {
  color: var(--text-dim); text-decoration: none; font-size: 0.9rem; position: relative; transition: color 0.25s ease;
}
.nav-links a::after {
  content: ""; position: absolute; left: 0; bottom: -5px; width: 0; height: 2px;
  background: var(--grad); border-radius: 2px; transition: width 0.3s ease;
}
.nav-links a:hover { color: var(--text); }
.nav-links a:hover::after { width: 100%; }
@media (max-width: 720px) { .nav-links { gap: 1rem; } .nav-links a { font-size: 0.74rem; } }

/* ---------- HERO ---------- */
.hero {
  position: relative; min-height: 92vh; display: flex; flex-direction: column; justify-content: center;
  padding: 8rem 6vw 4rem; max-width: 1180px; margin: 0 auto; overflow: hidden;
}
.hero-eyebrow {
  color: var(--cyan); font-size: 0.85rem; margin: 0 0 1.4rem; position: relative; z-index: 1;
}
.hero-name {
  position: relative; z-index: 1;
  font-family: var(--font-display); font-weight: 700;
  font-size: clamp(2.4rem, 6.5vw, 4.6rem); line-height: 1.05; margin: 0;
  animation: riseIn 0.9s cubic-bezier(0.16,1,0.3,1) both;
}
.hero-name .last { display: block; color: var(--text); opacity: 0.9; font-weight: 500; }
@keyframes riseIn { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
.hero-tagline {
  position: relative; z-index: 1;
  color: var(--text-dim); font-size: clamp(1.02rem, 1.6vw, 1.2rem); max-width: 560px;
  margin: 1.8rem 0 2.4rem; line-height: 1.65;
  animation: riseIn 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s both;
}
.hero-cta { position: relative; z-index: 1; display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2.6rem;
  animation: riseIn 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s both; }

.btn {
  position: relative; overflow: hidden;
  padding: 0.9rem 1.8rem; border-radius: 12px; text-decoration: none;
  font-size: 0.92rem; font-weight: 600; display: inline-block;
  transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s ease;
}
.btn-primary { background: var(--grad); background-size: 200% 200%; color: #100B22; animation: gradShift 6s ease infinite; }
.btn-primary:hover { transform: translateY(-3px); box-shadow: 0 16px 32px -12px rgba(236, 72, 153, 0.55); }
.btn-ghost { border: 1px solid var(--border); color: var(--text); background: rgba(255,255,255,0.03); }
.btn-ghost:hover { border-color: var(--cyan); color: var(--cyan); transform: translateY(-3px); box-shadow: 0 16px 32px -16px rgba(34, 211, 238, 0.4); }

.hero-links { position: relative; z-index: 1; display: flex; gap: 1.4rem; flex-wrap: wrap;
  animation: riseIn 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s both; }
.hero-link {
  display: flex; align-items: center; gap: 0.5rem; color: var(--text-dim);
  text-decoration: none; font-size: 0.88rem; padding-bottom: 2px;
  border-bottom: 1px solid transparent; transition: color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}
.hero-link:hover { color: var(--pink); border-color: var(--pink); transform: translateY(-2px); }
.hero-link svg { width: 17px; height: 17px; }

/* ---------- SECTION SHELL ---------- */
.section { position: relative; z-index: 1; padding: 6.5rem 6vw; max-width: 1180px; margin: 0 auto; }
.section-alt {
  background: var(--surface); max-width: none;
  padding-left: max(6vw, calc((100vw - 1180px)/2 + 6vw)); padding-right: max(6vw, calc((100vw - 1180px)/2 + 6vw));
  border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
}
.reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1); }
.reveal.is-visible { opacity: 1; transform: translateY(0); }
.section-eyebrow { font-size: 0.8rem; margin-bottom: 0.7rem; font-weight: 600; }
.section-title { font-family: var(--font-display); font-weight: 700;
  font-size: clamp(1.5rem, 3vw, 2.2rem); line-height: 1.25; margin: 0 0 2.4rem; max-width: 680px; }

/* ---------- ABOUT ---------- */
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.about-grid .section-title { margin-bottom: 0; }
.about-copy p { color: var(--text-dim); line-height: 1.75; font-size: 1.02rem; }
.about-stats { display: flex; gap: 2.4rem; margin-top: 1.7rem; flex-wrap: wrap; }
.stat { display: flex; flex-direction: column; }
.stat-num { font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; }
.stat-num.c1 { color: var(--purple); }
.stat-num.c2 { color: var(--pink); }
.stat-num.c3 { color: var(--amber); }
.stat-label { color: var(--text-dim); font-size: 0.8rem; margin-top: 0.2rem; }
@media (max-width: 820px) { .about-grid { grid-template-columns: 1fr; } }

/* ---------- SKILLS — colorful grouped tags ---------- */
.skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.2rem 2.5rem; }
.skill-group-name { font-family: var(--font-display); font-weight: 600; font-size: 0.98rem; margin: 0 0 0.9rem; }
.skill-tags { display: flex; flex-wrap: wrap; gap: 0.55rem; }
.skill-tag {
  font-size: 0.83rem; padding: 0.42rem 0.9rem; border-radius: 999px;
  border: 1px solid var(--tag-color, var(--purple)); color: var(--tag-color, var(--purple));
  background: color-mix(in srgb, var(--tag-color, var(--purple)) 12%, transparent);
  transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
}
.skill-tag:hover { transform: translateY(-3px) scale(1.05); box-shadow: 0 10px 20px -10px var(--tag-color, var(--purple)); }
@media (max-width: 820px) { .skills-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .skills-grid { grid-template-columns: 1fr; } }

/* ---------- EXPERIENCE ---------- */
.exp-list { display: flex; flex-direction: column; position: relative; padding-left: 2rem; }
.exp-list::before {
  content: ""; position: absolute; left: 0; top: 0.5rem; bottom: 0.5rem; width: 2px;
  background: var(--grad-cool); border-radius: 2px;
}
.exp-item { position: relative; padding-bottom: 3rem; }
.exp-item:last-child { padding-bottom: 0; }
.exp-dot {
  position: absolute; left: -2.45rem; top: 0.3rem; width: 14px; height: 14px; border-radius: 50%;
  background: var(--grad-cool); box-shadow: 0 0 0 5px rgba(34,211,238,0.15);
}
.exp-period { color: var(--cyan); font-size: 0.85rem; margin: 0 0 0.4rem; }
.exp-content h3 { margin: 0 0 0.2rem; font-family: var(--font-display); font-size: 1.25rem; }
.exp-org { color: var(--text-dim); margin: 0 0 1rem; }
.exp-content ul { margin: 0; padding-left: 1.1rem; color: var(--text-dim); line-height: 1.7; }

/* ---------- PROJECTS ---------- */
.project-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.6rem; }
.project-card {
  position: relative; background: var(--bg); border-radius: 16px; padding: 1.9rem;
  border: 1px solid var(--border); overflow: hidden;
  transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease;
}
.project-card::before {
  content: ""; position: absolute; inset: 0; padding: 1px; border-radius: 16px;
  background: var(--grad); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  opacity: 0; transition: opacity 0.4s ease;
}
.project-card:hover::before { opacity: 1; }
.project-card:hover { transform: translateY(-8px); box-shadow: 0 24px 48px -24px rgba(168, 85, 247, 0.4); }
.project-tag { font-size: 0.74rem; margin: 0 0 0.6rem; font-weight: 700; }
.project-card h3 { font-family: var(--font-display); font-size: 1.12rem; margin: 0 0 0.7rem; }
.project-desc { color: var(--text-dim); font-size: 0.92rem; line-height: 1.6; margin: 0 0 1.1rem; }
.project-stack { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.chip { font-size: 0.72rem; padding: 0.28rem 0.65rem; border-radius: 999px; background: rgba(255,255,255,0.06); color: var(--text-dim); }
@media (max-width: 980px) { .project-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { .project-grid { grid-template-columns: 1fr; } }

/* ---------- EDUCATION ---------- */
.edu-list { display: flex; flex-direction: column; gap: 1.3rem; }
.edu-item { display: flex; gap: 1.6rem; align-items: baseline; padding-bottom: 1.3rem; border-bottom: 1px solid var(--border); }
.edu-item:last-child { border-bottom: none; }
.edu-year { min-width: 3.4rem; font-family: var(--font-mono); font-size: 0.85rem; color: var(--amber); }
.edu-item h4 { margin: 0 0 0.2rem; font-family: var(--font-display); font-size: 1.02rem; }
.edu-item p { margin: 0; color: var(--text-dim); }

/* ---------- CONTACT ---------- */
.contact-band {
  position: relative; overflow: hidden;
  background: var(--grad); background-size: 200% 200%; animation: gradShift 8s ease infinite;
  border-radius: 24px; padding: 3.6rem 3vw; text-align: center; margin: 0 6vw 5rem; max-width: 1180px;
  color: #150B2A;
}
@media (min-width: 1300px) { .contact-band { margin-left: auto; margin-right: auto; } }
.contact-band h2 { font-family: var(--font-display); font-weight: 700; font-size: clamp(1.5rem, 3vw, 2.2rem); margin: 0 0 0.8rem; }
.contact-band p { color: rgba(21,11,42,0.75); margin: 0 0 2rem; font-weight: 500; }
.contact-links { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
.contact-link {
  display: flex; align-items: center; gap: 0.55rem; padding: 0.85rem 1.4rem;
  border: 1px solid rgba(21,11,42,0.25); border-radius: 999px; color: #150B2A; font-weight: 600;
  text-decoration: none; transition: all 0.3s cubic-bezier(0.16,1,0.3,1); background: rgba(255,255,255,0.18);
}
.contact-link:hover { background: #150B2A; color: #fff; border-color: #150B2A; transform: translateY(-4px); }
.contact-link svg { width: 17px; height: 17px; }

.footer { position: relative; z-index: 1; text-align: center; padding: 0 6vw 3rem; color: var(--text-dim); font-size: 0.78rem; }

a:focus-visible, button:focus-visible { outline: 2px solid var(--cyan); outline-offset: 3px; }
`;

function GlobalStyles() {
  return <style>{STYLES}</style>;
}

/* ------------------------------------------------------------------ */
/*  ICONS                                                               */
/* ------------------------------------------------------------------ */

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.11 4.18 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13.95.36 1.87.68 2.75a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.33-1.24a2 2 0 0 1 2.11-.45c.88.32 1.8.55 2.75.68A2 2 0 0 1 22 16.92z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
    <path d="M10 9h4v2c.7-1.3 2.2-2.3 4-2.3 3 0 5 2 5 5.6V21h-4v-6c0-1.8-.7-3-2.4-3S13 13.2 13 15v6h-4z" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  HOOK — reveal on scroll                                             */
/* ------------------------------------------------------------------ */

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ------------------------------------------------------------------ */
/*  NAV                                                                 */
/* ------------------------------------------------------------------ */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <a href="#home" className="nav-logo grad-text">Siva Kumari</a>
      <div className="nav-links">
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <p className="hero-eyebrow mono">// frontend developer</p>
      <h1 className="hero-name">
        <span className="grad-text">{PROFILE.first}</span>
        <span className="last">{PROFILE.last}</span>
      </h1>
      <p className="hero-tagline">{PROFILE.tagline}</p>
      <div className="hero-cta">
        <a href="#projects" className="btn btn-primary">View my work</a>
        <a href="#contact" className="btn btn-ghost">Get in touch</a>
      </div>
      <div className="hero-links">
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hero-link">
          <LinkedInIcon /> LinkedIn
        </a>
        <a href={`mailto:${PROFILE.email}`} className="hero-link">
          <MailIcon /> {PROFILE.email}
        </a>
        <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} className="hero-link">
          <PhoneIcon /> {PROFILE.phone}
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ABOUT                                                               */
/* ------------------------------------------------------------------ */

function About() {
  const [ref, visible] = useReveal();
  return (
    <section id="about" className="section">
      <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
        <p className="section-eyebrow mono grad-text">01 — About</p>
        <div className="about-grid">
          <h2 className="section-title">A developer who thinks in clear, logical steps.</h2>
          <div className="about-copy">
            <p>{OBJECTIVE}</p>
            <div className="about-stats">
              <div className="stat"><span className="stat-num c1">2024</span><span className="stat-label">B.Tech, ECE</span></div>
              <div className="stat"><span className="stat-num c2">02</span><span className="stat-label">Companies</span></div>
              <div className="stat"><span className="stat-num c3">03</span><span className="stat-label">Shipped projects</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SKILLS                                                              */
/* ------------------------------------------------------------------ */

const TAG_COLORS = ["var(--purple)", "var(--pink)", "var(--amber)", "var(--cyan)", "var(--green)"];

function Skills() {
  const [ref, visible] = useReveal();
  return (
    <section id="skills" className="section section-alt">
      <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
        <p className="section-eyebrow mono grad-text">02 — Skills</p>
        <h2 className="section-title">Tools I reach for.</h2>
        <div className="skills-grid">
          {SKILLS.map((g, gi) => (
            <div key={g.group}>
              <h3 className="skill-group-name">{g.group}</h3>
              <div className="skill-tags">
                {g.items.map((s, si) => (
                  <span
                    key={s}
                    className="skill-tag"
                    style={{ "--tag-color": TAG_COLORS[(gi + si) % TAG_COLORS.length] }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  EXPERIENCE                                                         */
/* ------------------------------------------------------------------ */

function Experience() {
  const [ref, visible] = useReveal();
  return (
    <section id="experience" className="section">
      <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
        <p className="section-eyebrow mono grad-text">03 — Experience</p>
        <h2 className="section-title">Where the work has happened.</h2>
        <div className="exp-list">
          {EXPERIENCE.map((job) => (
            <div className="exp-item" key={job.org}>
              <div className="exp-dot" />
              <p className="exp-period mono">{job.period}</p>
              <div className="exp-content">
                <h3>{job.role}</h3>
                <p className="exp-org">{job.org}</p>
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PROJECTS                                                            */
/* ------------------------------------------------------------------ */

const PROJECT_TAG_COLORS = ["var(--purple)", "var(--pink)", "var(--cyan)"];

function Projects() {
  const [ref, visible] = useReveal();
  return (
    <section id="projects" className="section section-alt">
      <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
        <p className="section-eyebrow mono grad-text">04 — Projects</p>
        <h2 className="section-title">Things I've built end to end.</h2>
        <div className="project-grid">
          {PROJECTS.map((proj, i) => (
            <article className="project-card" key={proj.title}>
              <p className="project-tag mono" style={{ color: PROJECT_TAG_COLORS[i % PROJECT_TAG_COLORS.length] }}>
                {proj.tag}
              </p>
              <h3>{proj.title}</h3>
              <p className="project-desc">{proj.description}</p>
              <div className="project-stack">
                {proj.stack.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  EDUCATION                                                           */
/* ------------------------------------------------------------------ */

function Education() {
  const [ref, visible] = useReveal();
  return (
    <section id="education" className="section">
      <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
        <p className="section-eyebrow mono grad-text">05 — Education</p>
        <h2 className="section-title">Foundations.</h2>
        <div className="edu-list">
          {EDUCATION.map((e) => (
            <div className="edu-item" key={e.degree}>
              <span className="edu-year">{e.year}</span>
              <div><h4>{e.degree}</h4><p>{e.school}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CONTACT + FOOTER                                                    */
/* ------------------------------------------------------------------ */

function Contact() {
  const [ref, visible] = useReveal();
  return (
    <>
      <section id="contact" className="section" style={{ paddingBottom: 0 }}>
        <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
          <p className="section-eyebrow mono grad-text">06 — Contact</p>
        </div>
      </section>
      <div className="contact-band">
        <h2>Let's build something dependable together.</h2>
        <p>Open to frontend and full-stack roles.</p>
        <div className="contact-links">
          <a href={`mailto:${PROFILE.email}`} className="contact-link"><MailIcon /> {PROFILE.email}</a>
          <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} className="contact-link"><PhoneIcon /> {PROFILE.phone}</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="contact-link"><LinkedInIcon /> LinkedIn</a>
        </div>
      </div>
      <footer className="footer mono">© {new Date().getFullYear()} {PROFILE.name}</footer>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  APP                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  return (
    <div className="app">
      <GlobalStyles />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </div>
  );
}