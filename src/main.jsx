import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Database, Github, Linkedin, Mail, MapPin, Menu, X, Download, Sparkles, Terminal, Layers3, ExternalLink, Check, Server, Globe2 } from 'lucide-react';
import './style.css';

const skills = [
  { title: 'Backend engineering', icon: Server, items: ['Java', 'Java 8', 'Spring Boot', 'Spring MVC', 'Spring Core', 'Spring Security', 'Hibernate', 'Spring Data JPA', 'JDBC', 'REST APIs', 'JWT'] },
  { title: 'Frontend development', icon: Code2, items: ['JavaScript', 'React.js', 'HTML5', 'CSS3', 'Components', 'Hooks', 'Responsive UI'] },
  { title: 'Data & messaging', icon: Database, items: ['MySQL', 'SQL', 'Oracle SQL', 'Apache Kafka', 'Redis', 'RabbitMQ'] },
  { title: 'Tools & delivery', icon: Layers3, items: ['Git', 'GitHub', 'Maven', 'Postman', 'JUnit', 'Mockito', 'Docker', 'Jenkins', 'AWS'] },
];
const projects = [
  { no: '01', name: 'EventNest', type: 'FULL-STACK WEB APPLICATION', desc: 'A venue booking and reservation platform designed to make event enquiries and booking workflows easier to manage.', points: ['Built a Spring Boot backend with REST endpoints for booking operations.', 'Connected the application to a MySQL-compatible database using Spring Data JPA.', 'Created a responsive web experience and integrated frontend-to-backend communication.', 'Added booking notifications to support the reservation workflow.'], stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'React', 'REST API'], github: 'https://github.com/ShivamSingh0119/EventNest', demo: 'https://eventnest-dx6.pages.dev', visual: 'event' },
  { no: '02', name: 'AutoSphere', type: 'GARAGE MANAGEMENT SYSTEM', desc: 'A garage operations platform covering customer records, vehicle servicing, job cards and invoice workflows.', points: ['Designed REST APIs for customers, vehicles, services, job cards and invoices.', 'Implemented layered backend logic and CRUD operations with Spring Boot.', 'Integrated MySQL persistence through Hibernate and Spring Data JPA.', 'Built React components to connect the user interface with backend services.'], stack: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'React', 'REST API'], github: 'https://github.com/ShivamSingh0119', demo: '', visual: 'garage' },
  { no: '03', name: 'Broker Portal', type: 'BANKING & INSURANCE · EXPERIENCE', desc: 'Enterprise application work focused on broker workflows, business validations and backend service functionality.', points: ['Contributed to backend features and service-layer business logic.', 'Worked on REST APIs, data handling and validation workflows.', 'Used Java, Spring Boot, JPA/Hibernate and relational databases.', 'Supported debugging, issue analysis and application maintenance.'], stack: ['Java 8', 'Spring Boot', 'Microservices', 'REST APIs', 'MySQL', 'Oracle SQL'], github: '', demo: '', visual: 'bank' },
];
const experience = [
  { date: 'JUL 2026 — DEC 2026', role: 'Java Full Stack Developer Intern', company: 'TechHealth Apex Private Limited', place: 'Bengaluru, India', desc: 'Contributed to enterprise application development, including banking and insurance domain workflows. Worked across Java backend development, REST APIs, database integration, debugging and collaborative delivery.', tags: ['Java', 'Spring Boot', 'Spring MVC', 'Hibernate / JPA', 'MySQL', 'Git'] },
  { date: '2022 — 2025', role: 'Bachelor of Computer Applications', company: 'B.N. Mandal University', place: 'Saharsa, Bihar', desc: 'Built a foundation in computer applications, programming, databases and software development.', tags: ['BCA', '83%'] },
];
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const nav = [['home','Home'],['about','About'],['skills','Skills'],['work','Projects'],['journey','Journey']];
  return <>
    <div className="noise" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span>SHIVAM<span className="brand-muted"> / PORTFOLIO</span></span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{nav.map(([id,label]) => <a key={id} className={active===id?'nav-link active':'nav-link'} href={`#${id}`} onClick={closeMenu}>{label}</a>)}<a className="nav-contact" href="mailto:itzshivamhere@gmail.com" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15}/></a></nav>
    </header>
    <main>
      <section className="hero section-wrap" id="home">
       <div className="hero-grid">
  <div className="hero-copy">
    <div className="eyebrow">
      <span className="live-dot" />
      JAVA FULL STACK DEVELOPER
      <span className="eyebrow-line" />
    </div>

    <h1>
      Building digital
      <br />
      <span className="serif">experiences</span>
      <br />
      that <span className="gradient-text">work.</span>
    </h1>

    <p className="hero-sub">
      I’m <strong>Shivam Kumar Singh</strong> — a developer focused on
      building dependable backend systems and clean, user-friendly
      web applications.
    </p>

    <div className="hero-actions">
      <a className="btn btn-primary" href="#work">
        Explore my work <ArrowUpRight size={17} />
      </a>

      <a
        className="btn btn-ghost"
        href="https://mail.google.com/mail/?view=cm&fs=1&to=itzshivamhere@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Mail size={16} /> Get in touch
      </a>
    </div>

    <div className="hero-meta">
      <span><MapPin size={14} /> Bengaluru, India</span>
      <span className="meta-divider" />
      <span>Open to opportunities</span>
    </div>
  </div>
          <div className="hero-art">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
            <div className="code-card"><div className="code-top"><div className="window-dots"><i/><i/><i/></div><span>developer.java</span><span className="code-lock">●</span></div><div className="code-body"><div><em>01</em><span className="code-purple">public class</span> <span className="code-yellow">Developer</span> {'{'}</div><div><em>02</em>&nbsp;&nbsp;<span className="code-purple">String</span> name = <span className="code-green">"Shivam"</span>;</div><div><em>03</em>&nbsp;&nbsp;<span className="code-purple">String</span> role = <span className="code-green">"Java Full Stack"</span>;</div><div><em>04</em>&nbsp;&nbsp;<span className="code-purple">String[]</span> focus = {'{'}</div><div><em>05</em>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">"Build"</span>, <span className="code-green">"Learn"</span>,</div><div><em>06</em>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">"Improve"</span></div><div><em>07</em>&nbsp;&nbsp;{'}'};</div><div><em>08</em> {'}'}</div></div><div className="code-bottom"><span><span className="live-dot"/> Available for new opportunities</span><span>JAVA · REACT</span></div></div>
            <div className="float-chip chip-top"><Code2 size={16}/> <span>Clean code<br/><b>Thoughtful build</b></span></div><div className="float-chip chip-bottom"><Sparkles size={17}/> <span>Always<br/><b>Learning</b></span></div>
            <div className="hero-index">01 <span>/ 05</span></div>
          </div>
        </div>
        <a className="scroll-cue" href="#about"><span className="scroll-line"/> SCROLL TO EXPLORE <ArrowDown size={13}/></a>
      </section>
      <section className="intro section-wrap" id="about"><div className="section-kicker">01 / A LITTLE INTRODUCTION</div><div className="intro-grid"><h2>Curiosity in.<br/><span className="serif">Code out.</span></h2><div className="intro-text"><p className="lead">I enjoy turning ideas into useful software — from designing backend APIs to connecting them with intuitive interfaces.</p><p>My core focus is Java-based application development with Spring Boot, relational databases and React. I value readable code, practical problem-solving and understanding how each piece of an application works together.</p><div className="quick-facts"><div><strong>Java</strong><span>Core strength</span></div><div><strong>Full Stack</strong><span>Development focus</span></div><div><strong>Bengaluru</strong><span>Based in India</span></div></div></div></div></section>
      <section className="skills-section section-wrap" id="skills"><div className="section-heading"><div><div className="section-kicker">02 / MY TOOLKIT</div><h2>Skills & <span className="serif">technologies.</span></h2></div><p>A practical toolkit for building, connecting<br/>and maintaining modern applications.</p></div><div className="skills-grid">{skills.map((group,i)=>{const Icon=group.icon;return <article className="skill-card" key={group.title}><div className="skill-card-top"><span className="skill-icon"><Icon size={19}/></span><span className="skill-number">0{i+1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></article>})}</div></section>
      <section className="work-section section-wrap" id="work"><div className="section-heading"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Things I’ve <span className="serif">built.</span></h2></div><p>Projects and application work that bring<br/>my technical skills into practice.</p></div><div className="project-list">{projects.map(p=><article className="project-row" key={p.no}><div className={`project-visual ${p.visual}`}><div className="visual-grid"/><div className="visual-window"><div className="visual-bar"><i/><i/><i/><span>{p.visual==='event'?'eventnest.app':p.visual==='garage'?'autosphere.app':'broker.portal'}</span></div>{p.visual==='event'?<div className="event-visual"><div className="event-sun"/><span>MAKE IT<br/><b>MEMORABLE.</b></span><div className="event-blocks"><i/><i/><i/></div></div>:p.visual==='garage'?<div className="garage-visual"><div className="garage-sidebar"/><div className="garage-content"><span/><span/><span/><div className="garage-chart"/></div></div>:<div className="bank-visual"><div className="bank-sidebar"/><div className="bank-main"><span/><span/><span/><div className="bank-table"><i/><i/><i/><i/></div></div></div>}</div><span className="visual-caption">{p.no} — PROJECT SNAPSHOT</span></div><div className="project-info"><div className="project-type">{p.type}</div><div className="project-title-line"><h3>{p.name}</h3><span>{p.no}</span></div><p className="project-desc">{p.desc}</p><ul>{p.points.map(point=><li key={point}>{point}</li>)}</ul><div className="project-stack">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-links">{p.github&&<a href={p.github} target="_blank" rel="noreferrer"><Github size={15}/> Source code <ArrowUpRight size={14}/></a>}{p.demo&&<a href={p.demo} target="_blank" rel="noreferrer"><Globe2 size={15}/> Live website <ArrowUpRight size={14}/></a>}{!p.github&&!p.demo&&<span className="private-note">Professional project experience</span>}</div></div></article>)}</div></section>
      <section className="journey-section section-wrap" id="journey"><div className="section-heading"><div><div className="section-kicker">04 / THE JOURNEY</div><h2>Learning by <span className="serif">building.</span></h2></div><p>Every experience adds a new layer<br/>to the way I approach engineering.</p></div><div className="timeline">{experience.map((e,i)=><article className="timeline-item" key={e.role}><div className="timeline-marker">0{i+1}</div><div className="timeline-content"><div className="timeline-date">{e.date}</div><h3>{e.role}</h3><div className="timeline-company">{e.company} <span>·</span> {e.place}</div><p>{e.desc}</p><div className="project-stack">{e.tags.map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div></section>
      <section className="contact-section section-wrap" id="contact"><div className="contact-panel"><div className="contact-orb"/><div className="section-kicker">05 / HAVE A PROJECT IN MIND?</div><h2>Let’s build<br/><span className="serif">something useful.</span></h2><p>Interested in working together or discussing an opportunity? I’d be glad to connect.</p><a className="btn btn-primary" href="mailto:itzshivamhere@gmail.com">Start a conversation <ArrowUpRight size={17}/></a><div className="contact-email">itzshivamhere@gmail.com</div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SHIVAM<span className="brand-muted"> / PORTFOLIO</span></span></a><span>Designed & built with curiosity. © {new Date().getFullYear()} Shivam Kumar Singh</span><div className="socials"><a href="https://linkedin.com/in/itzshivamhere2004" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="https://github.com/ShivamSingh0119" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="mailto:itzshivamhere@gmail.com" aria-label="Email"><Mail size={17}/></a></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
