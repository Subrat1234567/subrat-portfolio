import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Code2, ExternalLink, Github, GraduationCap, Linkedin, Mail, Menu, Network, ShieldCheck, Sparkles, X } from 'lucide-react';
import './style.css';

const profile = {
  name: 'Subrat Kumar Majhi',
  email: 'majhisubratbiki123@gmail.com',
  github: 'https://github.com/Subrat1234567',
  linkedin: 'https://www.linkedin.com/in/subrat-kumar-majhi-452806298/',
};

const projects = [
  { n:'01', title:'AAGMAN', type:'AI · Smart Mobility', desc:'AI-based smart traffic management system combining camera, radar and thermal sensing for real-time traffic analytics and adaptive signal optimization.', tags:['Python','AI / ML','Computer Vision','IoT'], result:'IIT Bombay Techfest Hackathon finalist', link:'https://github.com/Subrat1234567/AAGMAN' },
  { n:'02', title:'DRISHTI', type:'AI · Crowd Intelligence', desc:'AI-powered crowd management and emergency ecosystem integrating drone, IoT, CCTV and telecom data, with a 3D command-centre dashboard and congestion prediction.', tags:['AI / ML','Three.js','IoT','Data Visualization'], result:'IISER Bhopal Ujjain Mahakumbh Hackathon · Top 36 finalist', link:'https://github.com/Subrat1234567/DRISHTI' },
  { n:'03', title:'Blue Carbon Registry', type:'Blockchain · Sustainability', desc:'Decentralized carbon registry and MRV platform using IoT monitoring, GPS data and blockchain-based carbon-credit tracking.', tags:['React','Node.js','MongoDB','Polygon','IoT'], result:'Smart India Hackathon internal round · GIET University', link:'https://github.com/Subrat1234567/BlueCarbon-Registry' },
];

const certifications = [
  ['ServiceNow Certified System Administrator (CSA)','ServiceNow','2026'],
  ['ServiceNow Certified Application Developer (CAD)','ServiceNow','2026'],
  ['Associate Cloud Engineer','Google Cloud','2026'],
  ['Fabric Analytics Engineer Associate','Microsoft','2026'],
  ['Digital Skills Readiness – Java Full Stack','Wipro TalentNext','2026'],
  ['Certificate of Merit · 96.98 percentile','HCL Tech Young Turks','2026'],
  ['OCI Generative AI Professional','Oracle','2025'],
  ['Programming in Java · Elite + Silver','NPTEL · IIT Kharagpur','2026'],
  ['Getting Started with Artificial Intelligence','IBM SkillsBuild','2025'],
  ['TCS iON Career Edge – Young Professional','TCS iON','2024'],
];

const skills = [
  ['Programming',['Java','Python','C','SQL']],
  ['Development',['React.js','Node.js','Express.js','FastAPI','HTML','CSS','JavaScript','REST APIs']],
  ['Cloud & Platforms',['Google Cloud','Microsoft Fabric','ServiceNow','Power BI']],
  ['Data & Tools',['MySQL','MongoDB','Git','GitHub','Data Structures & Algorithms']],
];

function App(){
  const [menu,setMenu] = useState(false);
  const [active,setActive] = useState('home');
  const nav = [['home','Home'],['about','About'],['experience','Experience'],['projects','Projects'],['credentials','Credentials'],['contact','Contact']];
  const close = (id) => { setActive(id); setMenu(false); };
  return <>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="header"><a className="brand" href="#home" onClick={()=>close('home')}>SM<span>.</span></a>
      <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
      <nav className={menu?'nav open':'nav'}>{nav.map(([id,label])=><a key={id} className={active===id?'active':''} href={'#'+id} onClick={()=>close(id)}>{label}</a>)}<a className="nav-cta" href={`mailto:${profile.email}`}>Let's talk <ArrowUpRight size={14}/></a></nav>
    </header>
    <main>
      <section className="hero section" id="home">
        <div className="hero-copy"><div className="eyebrow"><span className="pulse"/> COMPUTER SCIENCE & ENGINEERING <span className="eyebrow-line"/></div>
          <p className="hero-kicker">Hello, I'm</p><h1>Subrat Kumar<br/><span>Majhi.</span></h1>
          <p className="hero-desc">Aspiring <strong>Software Engineer</strong> focused on building useful digital products with Java, full-stack development, cloud and AI.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button secondary" href={`mailto:${profile.email}`}>Get in touch <Mail size={16}/></a></div>
          <div className="socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a></div>
        </div>
        <div className="hero-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/><div className="core"><span>SM</span><small>BUILD · LEARN · CREATE</small></div><div className="float-card card-top"><ShieldCheck size={17}/><span>TCS Ninja<br/><b>Selected</b></span></div><div className="float-card card-bottom"><Award size={17}/><span>ServiceNow<br/><b>CSA + CAD</b></span></div><div className="art-label">01 / ENGINEERING MINDSET</div></div>
        <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>
      <section className="stats section" aria-label="Highlights"><div className="stat"><strong>8.24</strong><span>Current CGPA</span></div><div className="stat"><strong>CSA <i>+</i> CAD</strong><span>ServiceNow certified</span></div><div className="stat"><strong>Top 45</strong><span>SIH achievement</span></div><div className="stat"><strong>96.98<span className="percent">%</span></strong><span>HCL Young Turks percentile</span></div></section>
      <section className="section content-section" id="about"><div className="section-head"><span className="eyebrow">01 / ABOUT ME</span><h2>Curious by nature.<br/><span>Driven by building.</span></h2></div><div className="about-grid"><div className="about-lead"><p className="large-copy">I’m a Computer Science and Engineering student at <strong>GIET University</strong>, graduating in 2027. I enjoy turning complex problems into practical, reliable software.</p><p>My experience spans full-stack development, data visualization, cloud platforms and AI-enabled hackathon projects. I value continuous learning, thoughtful engineering and working with people to bring ideas to life.</p><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a></div><div className="about-facts"><div><span>EDUCATION</span><strong>B.Tech · Computer Science & Engineering</strong><small>GIET University, Gunupur · 2023–2027</small></div><div><span>LOCATION</span><strong>Gunupur, Odisha, India</strong></div><div><span>CAREER MILESTONE</span><strong>Selected for TCS Ninja</strong><small>Assistant System Engineer – Trainee</small></div></div></div></section>
      <section className="section content-section" id="experience"><div className="section-head"><span className="eyebrow">02 / EXPERIENCE</span><h2>Learning through<br/><span>real-world work.</span></h2></div><div className="timeline">
        <article className="timeline-item"><div className="timeline-date">FEB 2026 — APR 2026</div><div><h3>Data Visualization Virtual Intern</h3><p className="company">Infosys Springboard · Virtual Internship 6.0</p><ul><li>Analyzed 500+ social media engagement records using Power BI.</li><li>Created four interactive dashboards to explore audience behavior and posting-time trends.</li></ul></div></article>
        <article className="timeline-item"><div className="timeline-date">2026</div><div><h3>Python Full Stack Development Intern</h3><p className="company">EduSkills Foundation</p><ul><li>Developed REST APIs using FastAPI with authentication and database integration.</li><li>Built React components and full-stack applications with CRUD functionality.</li><li>Used Git and GitHub for version control and collaboration.</li></ul></div></article>
        <article className="timeline-item"><div className="timeline-date">DEC 2025 — JAN 2026</div><div><h3>AI for Sustainability – Winter Intern</h3><p className="company">1M1B × IBM SkillsBuild · Virtual</p><ul><li>Explored machine learning, Agentic AI and RAG systems for sustainability challenges.</li><li>Proposed AI-driven ideas for environmental and social impact.</li></ul></div></article>
        <article className="timeline-item"><div className="timeline-date">JUN — AUG 2026</div><div><h3>Digital Skills Readiness – Java Full Stack</h3><p className="company">Wipro TalentNext</p><ul><li>Completed the Java Full Stack readiness program.</li></ul></div></article>
      </div></section>
      <section className="section content-section" id="projects"><div className="section-head"><span className="eyebrow">03 / SELECTED PROJECTS</span><h2>Ideas made<br/><span>tangible.</span></h2><p className="section-note">A selection of engineering projects across AI, smart infrastructure and sustainability.</p></div><div className="project-grid">{projects.map(p=><article className="project-card" key={p.n}><div className="project-top"><span>{p.n} / PROJECT</span><Code2 size={20}/></div><p className="project-type">{p.type}</p><h3>{p.title}</h3><p className="project-desc">{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-bottom"><span>{p.result}</span><a href={p.link} target="_blank" rel="noreferrer" aria-label={`View ${p.title} on GitHub`}><ArrowUpRight size={19}/></a></div></article>)}</div></section>
      <section className="section content-section" id="credentials"><div className="section-head"><span className="eyebrow">04 / CREDENTIALS & RECOGNITION</span><h2>Proof of progress.<br/><span>Built over time.</span></h2></div><div className="credential-layout"><div className="cert-list">{certifications.map(([name,org,year],i)=><div className="cert-row" key={name}><div className="cert-icon"><Award size={18}/></div><div className="cert-info"><strong>{name}</strong><span>{org}</span></div><time>{year}</time></div>)}</div><div className="recognition"><div className="recognition-card"><Sparkles size={20}/><span>CAREER MILESTONE</span><h3>TCS Ninja</h3><p>Selected as Assistant System Engineer – Trainee.</p></div><div className="recognition-card"><Award size={20}/><span>HACKATHON</span><h3>Smart India Hackathon</h3><p>Top 45 shortlisted achievement with Team Trishul.</p></div><div className="recognition-card"><Network size={20}/><span>HACKATHON</span><h3>DRISHTI · Top 36</h3><p>IISER Bhopal Ujjain Mahakumbh Hackathon finalist.</p></div><div className="recognition-card"><BriefcaseBusiness size={20}/><span>LEADERSHIP</span><h3>Learnathon 4.0</h3><p>Student organizing team · Overall Monitoring, GIET University.</p></div></div></div>
        <div className="ip-card"><div className="ip-symbol"><ShieldCheck size={25}/></div><div><span className="eyebrow">INTELLECTUAL PROPERTY · SOFTWARE COPYRIGHT</span><h3>Blue Carbon Registry and MRV System</h3><p>Listed contributor · GIET University IPFC March 2026 report</p><small>Reference: SW-11697/2026-CO · Copyright entry</small></div><a href="https://www.giet.edu/documents/2026/04/IPFC-GIET-University-Cell-March-2026-Report.pdf" target="_blank" rel="noreferrer" aria-label="Open GIET IPFC report"><ExternalLink size={19}/></a></div>
        <div className="skills-block"><div><span className="eyebrow">TECHNICAL TOOLKIT</span><h3>Skills I work with</h3></div><div className="skills-grid">{skills.map(([group,items])=><div className="skill-group" key={group}><strong>{group}</strong><div className="tags">{items.map(s=><span key={s}>{s}</span>)}</div></div>)}</div></div>
      </section>
      <section className="contact-section section" id="contact"><div className="contact-inner"><span className="eyebrow">05 / WHAT'S NEXT?</span><h2>Have an idea?<br/><span>Let's build it.</span></h2><p>I'm always interested in meaningful engineering challenges, collaboration and opportunities to learn.</p><a className="button primary" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={17}/></a><div className="contact-links"><a href={profile.email.startsWith('mailto:')?profile.email:`mailto:${profile.email}`}><Mail size={16}/> {profile.email}</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a></div></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home">SM<span>.</span></a><span>Designed & built with intention.</span><span>© {new Date().getFullYear()} Subrat Kumar Majhi</span></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
