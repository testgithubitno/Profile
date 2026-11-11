import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import profilePhoto from '../../image.png';
import {
  ArrowRight,
  ArrowUp,
  BrainCircuit,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Download,
  GitBranch,
  Globe,
  Mail,
  MapPin,
  Menu,
  X,
} from 'lucide-react';
import {
  activities,
  caseStudies,
  certifications,
  education,
  experience,
  impactStats,
  navItems,
  profile,
  projects,
  skillGroups,
  strengths,
} from './data/portfolio';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.56, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const backgroundParallax = useSpring(useTransform(scrollY, [0, 3200], [0, -260]), {
    stiffness: 42,
    damping: 24,
    restDelta: 0.5,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 240);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-shell">
      <div className="ambient-layer" aria-hidden="true">
        <motion.div className="ambient-parallax" style={{ y: shouldReduceMotion ? 0 : backgroundParallax }}>
          <svg className="neural-network" viewBox="0 0 1440 1200" preserveAspectRatio="none" aria-hidden="true">
            <g className="network-lines">
              <path d="M80 170 250 260 430 190 610 300 790 210 990 310 1190 180 1380 260" />
              <path d="M80 170 120 470 310 560 430 190M250 260 310 560 520 470 610 300 760 540 990 310" />
              <path d="M790 210 760 540 950 620 990 310 1180 520 1190 180 1380 260 1360 600" />
              <path d="M120 470 90 790 280 900 310 560 520 820 520 470 760 540 760 880 950 620 980 890 1180 520 1190 820 1360 600" />
              <path d="M90 790 250 1080 520 820 700 1100 760 880 980 890 1180 820 1320 1080" />
            </g>
            <g className="network-flow">
              <path d="M80 170 250 260 430 190 610 300 790 210 990 310 1190 180 1380 260" />
              <path d="M120 470 310 560 520 470 760 540 950 620 1180 520 1360 600" />
            </g>
            <g className="network-nodes">
              <circle cx="80" cy="170" r="4" /><circle cx="250" cy="260" r="3" /><circle cx="430" cy="190" r="5" />
              <circle cx="610" cy="300" r="3" /><circle cx="790" cy="210" r="4" /><circle cx="990" cy="310" r="5" />
              <circle cx="1190" cy="180" r="3" /><circle cx="1380" cy="260" r="4" /><circle cx="120" cy="470" r="4" />
              <circle cx="310" cy="560" r="5" /><circle cx="520" cy="470" r="3" /><circle cx="760" cy="540" r="5" />
              <circle cx="950" cy="620" r="3" /><circle cx="1180" cy="520" r="4" /><circle cx="1360" cy="600" r="5" />
              <circle cx="90" cy="790" r="3" /><circle cx="280" cy="900" r="4" /><circle cx="520" cy="820" r="5" />
              <circle cx="760" cy="880" r="3" /><circle cx="980" cy="890" r="4" /><circle cx="1190" cy="820" r="5" />
              <circle cx="250" cy="1080" r="3" /><circle cx="700" cy="1100" r="4" /><circle cx="1320" cy="1080" r="3" />
            </g>
          </svg>
          <span className="ambient-orb orb-1" />
          <span className="ambient-orb orb-2" />
          <span className="ambient-orb orb-3" />
          <span className="ambient-ring ring-1" />
          <span className="ambient-ring ring-2" />
        </motion.div>
      </div>

      <motion.div className="scroll-progress" style={{ scaleX: smoothProgress }} aria-hidden="true" />

      <header className="topbar">
        <div className="container nav-wrap">
          <Link to="/" className="brand" aria-label="Go to homepage" onClick={() => setMobileOpen(false)}>
            <span className="brand-mark">A</span>
            <span className="brand-copy">Anvesh Bommana</span>
          </Link>

          <nav className={`main-nav ${mobileOpen ? 'open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        className="nav-indicator"
                        layoutId="active-nav-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="button button-ghost" href="/resume.pdf" download="Anvesh_Bommana_Resume.pdf">
              <Download size={16} /> Download Resume
            </a>
            <button type="button" className="menu-toggle" onClick={() => setMobileOpen((prev) => !prev)} aria-label="Toggle menu">
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            className="route-transition"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, filter: 'blur(3px)' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="brand brand-footer">
              <span className="brand-mark">A</span>
              <span className="brand-copy">Anvesh Bommana</span>
            </div>
            <p className="muted small">AI/ML Developer building intelligent systems, computer vision workflows, and scalable software applications.</p>
          </div>
          <div className="footer-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href="mailto:anveshbommana1234@gmail.com">Email</a>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button type="button" className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <ArrowUp size={16} />
        </button>
      )}
    </div>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero-section section">
        <div className="container hero-grid">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} transition={{ duration: 0.6 }} className="hero-copy">
            <motion.div className="status-pill" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <span className="status-dot" /> Available for AI and product engineering work
            </motion.div>

            <span className="eyebrow">AI/ML Developer • Computer Vision Engineer • Full-Stack AI Engineer</span>
            <h1>{profile.headline}</h1>
            <p className="lead">
              {profile.intro}
            </p>

            <div className="cta-row">
              <a className="button" href="/resume.pdf" download="Anvesh_Bommana_Resume.pdf">
                Download Resume <Download size={16} />
              </a>
              <Link className="button button-ghost" to="/projects">
                Explore Projects <ArrowRight size={16} />
              </Link>
            </div>

            <div className="hero-stats">
              {impactStats.map((stat) => (
                <div key={stat.label} className="hero-stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-meta">
              <div>
                <span className="meta-label">Location</span>
                <strong>{profile.location}</strong>
              </div>
              <div>
                <span className="meta-label">Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <div>
                <span className="meta-label">Links</span>
                <div className="social-links">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <Globe size={16} />
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <GitBranch size={16} />
                  </a>
                  <a href={`mailto:${profile.email}`} aria-label="Email">
                    <Mail size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeInUp} transition={{ duration: 0.7, delay: 0.15 }} className="hero-visual">
            <motion.div className="profile-card" whileHover={{ y: -10, scale: 1.01 }} transition={{ type: 'spring', stiffness: 180, damping: 16 }}>
              <div className="profile-orb">
                <img className="profile-photo" src={profilePhoto} alt={`Portrait of ${profile.name}`} />
              </div>
              <div className="profile-card-body">
                <p className="mini-label">Professional Focus</p>
                <h3>{profile.name}</h3>
                <p>{profile.role}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div className="section-heading" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <span className="eyebrow">Core capabilities</span>
            <h2>From AI models to production-ready software.</h2>
          </motion.div>
          <div className="feature-grid">
            {strengths.map((item, index) => (
              <motion.div
                key={item}
                className="feature-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <CheckCircle2 size={18} />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt-section">
        <div className="container">
          <motion.div className="section-heading narrow" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <span className="eyebrow">Experience snapshot</span>
            <h2>Engineering AI workflows with practical impact.</h2>
          </motion.div>
          <div className="experience-preview">
            {experience.map((item, index) => (
              <motion.article
                className="glass-card"
                key={item.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
              >
                <div className="card-label-row">
                  <span className="card-label">Current</span>
                  <span>{item.period}</span>
                </div>
                <h3>{item.role}</h3>
                <p className="company-line">
                  <Building2 size={15} /> {item.company}
                </p>
                <p className="muted">{item.location}</p>
                <ul className="bullet-list">
                  {item.contributions.slice(0, 3).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div className="section-heading" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <span className="eyebrow">Skills</span>
            <h2>Technical depth across AI, vision, and software engineering.</h2>
          </motion.div>
          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <motion.div
                key={group.category}
                className="skill-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
              >
                <h3>{group.category}</h3>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt-section">
        <div className="container">
          <motion.div className="section-heading inline-heading" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <div>
              <span className="eyebrow">Featured projects</span>
              <h2>Applied AI and computer vision work.</h2>
            </div>
            <Link className="inline-link" to="/projects">
              View all projects <ChevronRight size={17} />
            </Link>
          </motion.div>
          <div className="project-grid">
            {projects.slice(0, 3).map((project, index) => (
              <motion.article
                key={project.slug}
                className="project-card glass-card"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -8, scale: 1.01 }}
              >
                <div className="card-label-row">
                  <span className="card-label">{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="muted">{project.problem}</p>
                <div className="tag-list compact">
                  {project.technologies.slice(0, 4).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <Link className="inline-link" to={`/projects/${project.slug}`}>
                  Read case study <ChevronRight size={17} />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <section className="page-section section">
      <div className="container narrow-container">
        <Reveal className="page-header">
          <span className="eyebrow">About</span>
          <h1>AI engineer with practical experience across model development, software integration, and deployment.</h1>
        </Reveal>
        <div className="content-grid about-grid">
          <Reveal className="glass-card">
            <p>
              I build AI-powered solutions that connect machine learning, computer vision, and software engineering into usable products. My work spans model development, RAG workflows, document processing, backend APIs, and deployment on cloud infrastructure.
            </p>
            <p>
              At Matwhiz Ingenuity Private Limited, I have worked on AI application development, PDF extraction workflows, local RAG systems, industrial image analysis, and production-oriented computer vision pipelines. I also contribute to the full software lifecycle, from experimentation and evaluation to integration and deployment.
            </p>
          </Reveal>
          <Reveal className="glass-card" delay={0.08}>
            <h3>Selected strengths</h3>
            <ul className="feature-list">
              {strengths.map((item) => (
                <li key={item}><CheckCircle2 size={16} /> {item}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="content-grid about-grid top-gap-large">
          <Reveal className="glass-card">
            <h3>Education</h3>
            <ul className="feature-list">
              {education.map((item) => (
                <li key={item.degree}><CheckCircle2 size={16} /> {item.degree} — {item.institution} ({item.note})</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="glass-card" delay={0.08}>
            <h3>Certifications & activities</h3>
            <ul className="feature-list">
              {certifications.map((item) => (
                <li key={item}><CheckCircle2 size={16} /> {item}</li>
              ))}
              {activities.map((item) => (
                <li key={item}><CheckCircle2 size={16} /> {item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ExperiencePage() {
  return (
    <section className="page-section section">
      <div className="container narrow-container">
        <Reveal className="page-header">
          <span className="eyebrow">Experience</span>
          <h1>Professional experience in applied AI and engineering.</h1>
        </Reveal>
        <div className="timeline">
          {experience.map((item) => (
            <motion.article
              key={item.company}
              className="glass-card timeline-item"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
            >
              <div className="timeline-badge" />
              <div className="timeline-content">
                <div className="card-label-row">
                  <span className="card-label">{item.period}</span>
                  <span>{item.location}</span>
                </div>
                <h3>{item.role}</h3>
                <p className="company-line"><Building2 size={15} /> {item.company}</p>
                <p className="muted">{item.summary}</p>
                <ul className="bullet-list">
                  {item.contributions.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="tag-list compact">
                  {item.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsPage() {
  return (
    <section className="page-section section">
      <div className="container wide-container">
        <Reveal className="page-header center-header">
          <span className="eyebrow">Skills</span>
          <h1>Building across the complete AI engineering lifecycle.</h1>
        </Reveal>
        <div className="skill-grid rich-grid">
          {skillGroups.map((group) => (
            <motion.div
              key={group.category}
              className="skill-card glass-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.4 }}
            >
              <h3>{group.category}</h3>
              <div className="tag-list">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', ...new Set(projects.map((project) => project.category.split(' | ')[0]))];

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.category.startsWith(activeFilter));
  }, [activeFilter]);

  return (
    <section className="page-section section">
      <div className="container wide-container">
        <Reveal className="page-header center-header">
          <span className="eyebrow">Projects</span>
          <h1>Selected work across AI, CV, back-end engineering, and deployment.</h1>
        </Reveal>

        <div className="filter-row">
          {filters.map((filter) => (
            <button key={filter} type="button" className={filter === activeFilter ? 'filter-pill active' : 'filter-pill'} onClick={() => setActiveFilter(filter)}>
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="project-grid large-grid">
          <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.article
              layout
              key={project.slug}
              className="project-card glass-card"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.28 }}
            >
              <div className="card-label-row">
                <span className="card-label">{project.category}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="muted">{project.problem}</p>
              <div className="tag-list compact">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <Link to={`/projects/${project.slug}`} className="inline-link">
                View project details <ArrowRight size={17} />
              </Link>
            </motion.article>
          ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <section className="page-section section">
      <div className="container narrow-container">
        <Link to="/projects" className="inline-link back-link">
          <ChevronRight size={17} className="rotate" /> Back to projects
        </Link>

        <div className="project-header">
          <span className="eyebrow">{project.category}</span>
          <h1>{project.title}</h1>
        </div>

        <div className="content-grid project-layout">
          <div className="glass-card">
            <h3>Problem</h3>
            <p>{project.problem}</p>
            <h3>Overview</h3>
            <p>{project.overview}</p>
            <h3>My contribution</h3>
            <p>{project.contribution}</p>
          </div>

          <div className="glass-card">
            <h3>Key features</h3>
            <ul className="feature-list">
              {project.keyFeatures.map((feature) => (
                <li key={feature}><CheckCircle2 size={16} /> {feature}</li>
              ))}
            </ul>
            <div className="tag-list compact top-gap">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card architecture-card">
          <h3>Technical workflow</h3>
          <div className="flow-diagram">
            {project.workflow.map((step, index) => (
              <div key={step} className="flow-step">
                <span>{step}</span>
                {index < project.workflow.length - 1 && <ChevronRight size={16} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudiesPage() {
  return (
    <section className="page-section section">
      <div className="container wide-container">
        <Reveal className="page-header center-header">
          <span className="eyebrow">Case studies</span>
          <h1>How I approach engineering problems from concept to deployment.</h1>
        </Reveal>
        <div className="case-grid">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.slug}
              className="case-card glass-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
            >
              <h3>{study.title}</h3>
              <p className="muted">{study.overview}</p>
              <div className="case-gaps">
                <div>
                  <span>Challenge</span>
                  <p>{study.challenge}</p>
                </div>
                <div>
                  <span>Solution</span>
                  <p>{study.solution}</p>
                </div>
              </div>
              <Link to={`/case-studies/${study.slug}`} className="inline-link">
                Read case study <ChevronRight size={17} />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudyDetailPage() {
  const { slug } = useParams();
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return <NotFoundPage />;
  }

  return (
    <section className="page-section section">
      <div className="container narrow-container">
        <Link to="/case-studies" className="inline-link back-link">
          <ChevronRight size={17} className="rotate" /> Back to case studies
        </Link>
        <div className="project-header">
          <span className="eyebrow">Case study</span>
          <h1>{study.title}</h1>
        </div>

        <div className="content-grid project-layout">
          <div className="glass-card">
            <h3>Background</h3>
            <p>{study.overview}</p>
            <h3>Challenge</h3>
            <p>{study.challenge}</p>
          </div>
          <div className="glass-card">
            <h3>Solution</h3>
            <p>{study.solution}</p>
            <h3>Outcome</h3>
            <p>{study.outcome}</p>
          </div>
        </div>

        <div className="glass-card architecture-card">
          <h3>Engineering approach</h3>
          <div className="layer-stack">
            <div><BrainCircuit size={18} /> AI / ML Engineering</div>
            <div><Cpu size={18} /> Computer Vision</div>
            <div><Code2 size={18} /> Software Engineering</div>
            <div><Cloud size={18} /> Cloud & Deployment</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: { [key: string]: string } = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!form.email.trim()) nextErrors.email = 'Email is required.';
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!form.message.trim()) nextErrors.message = 'Message is required.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitMessage('Please correct the highlighted fields and try again.');
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Something went wrong while sending your message.');
      }

      setSubmitMessage(data.message || 'Thanks for reaching out. I will get back to you soon.');
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (error) {
      setSubmitMessage(error instanceof Error ? error.message : 'Something went wrong while sending your message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-section section">
      <div className="container contact-layout">
        <Reveal className="page-header contact-copy">
          <span className="eyebrow">Contact</span>
          <h1>Let’s build intelligent systems, practical AI products, and production-ready applications.</h1>
          <div className="contact-list">
            <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Globe size={16} /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer"><GitBranch size={16} /> GitHub</a>
            <span><MapPin size={16} /> {profile.location}</span>
          </div>
        </Reveal>

        <motion.form
          className="contact-form glass-card"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.56, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <label>
            <span>Name</span>
            <input type="text" value={form.name} onChange={(e) => updateField('name', e.target.value)} placeholder="Your name" />
            {errors.name && <small>{errors.name}</small>}
          </label>
          <label>
            <span>Email</span>
            <input type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} placeholder="you@example.com" />
            {errors.email && <small>{errors.email}</small>}
          </label>
          <label>
            <span>Subject</span>
            <input type="text" value={form.subject} onChange={(e) => updateField('subject', e.target.value)} placeholder="Project or collaboration inquiry" />
            {errors.subject && <small>{errors.subject}</small>}
          </label>
          <label>
            <span>Message</span>
            <textarea rows={5} value={form.message} onChange={(e) => updateField('message', e.target.value)} placeholder="Tell me about your project, challenge, or opportunity." />
            {errors.message && <small>{errors.message}</small>}
          </label>

          <button type="submit" className="button" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>

          {submitMessage && <p className="submit-message">{submitMessage}</p>}
        </motion.form>
      </div>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="page-section section">
      <div className="container narrow-container center-page">
        <span className="eyebrow">404</span>
        <h1>Page not found.</h1>
        <p className="muted">The page you requested does not exist or has moved.</p>
        <Link className="button" to="/">
          Back to homepage <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
