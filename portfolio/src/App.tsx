import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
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
  navItems,
  profile,
  projects,
  skillGroups,
  strengths,
} from './data/portfolio';

function EditorialBlock({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const location = useLocation();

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
      <header className="topbar">
        <div className="container nav-wrap">
          <Link to="/" className="brand" aria-label="Go to homepage" onClick={() => setMobileOpen(false)}>
            <span className="brand-mark">AB</span>
            <span className="brand-copy">Bommana Anvesh <small>AI / ML Developer</small></span>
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
                      <span className="nav-indicator" />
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
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="brand brand-footer"><span className="brand-mark">AB</span><span className="brand-copy">Bommana Anvesh</span></div>
            <p className="muted small">AI/ML Developer working on document processing, retrieval, and computer vision.</p>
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

function ProjectIndex({ projects: projectItems }: { projects: typeof projects }) {
  return (
    <div className="project-index">
      {projectItems.map((project, index) => (
        <Link className="project-row" key={project.slug} to={`/projects/${project.slug}`}>
          <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
          <div className="project-row-main">
            <p className="project-kicker">{project.category.split(' | ')[0]}</p>
            <h3>{project.title}</h3>
            <p className="project-summary">{project.problem}</p>
          </div>
          <p className="project-stack">{project.technologies.slice(0, 4).join(' · ')}</p>
          <span className="project-arrow" aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero-section section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Portfolio / 2026</p>
            <h1>{profile.headline}</h1>
            <p className="lead">{profile.intro}</p>
            <div className="cta-row">
              <Link className="text-action" to="/projects">Selected work <ArrowRight size={16} /></Link>
              <a className="text-action" href="/resume.pdf" download="Anvesh_Bommana_Resume.pdf">Résumé <Download size={15} /></a>
            </div>
          </div>
          <aside className="hero-aside" aria-label="Profile details">
            <img className="profile-photo" src={profilePhoto} alt={`Portrait of ${profile.name}`} />
            <div className="profile-caption">
              <p className="meta-label">Currently</p>
              <p><strong>{profile.role}</strong><br />MatWhiz Ingenuity</p>
              <p className="muted">{profile.location}</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section index-section">
        <div className="container editorial-split">
          <div className="section-label"><span>01</span><h2>Practice</h2></div>
          <div className="practice-list">
            {strengths.map((item, index) => (
              <div className="practice-row" key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section work-section">
        <div className="container">
          <div className="work-heading">
            <div><p className="eyebrow">02 / Selected work</p><h2>Projects in practice</h2></div>
            <Link className="text-action" to="/projects">All projects <ArrowRight size={16} /></Link>
          </div>
          <ProjectIndex projects={projects.slice(0, 5)} />
        </div>
      </section>

      <section className="section experience-band">
        <div className="container editorial-split">
          <div className="section-label"><span>03</span><h2>Experience</h2></div>
          <div className="experience-lineup">
            {experience.map((item) => (
              <article key={item.company}>
                <p className="eyebrow">{item.period}</p>
                <h3>{item.role}</h3>
                <p>{item.company} <span className="muted">/ {item.location}</span></p>
                <p className="muted">{item.summary}</p>
                <Link className="text-action" to="/experience">Full experience <ArrowRight size={15} /></Link>
              </article>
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
        <EditorialBlock className="page-header">
          <span className="eyebrow">About</span>
          <h1>I build document-processing and computer-vision workflows, from prototypes through application integration.</h1>
        </EditorialBlock>
        <div className="content-grid about-grid">
          <EditorialBlock className="editorial-panel">
            <p>
              At Matwhiz Ingenuity, I work on technical PDF extraction, local retrieval-augmented generation, and industrial image analysis. Recent tools include PyMuPDF, Tesseract, SentenceTransformers, FAISS, Flan-T5, and OpenCV.
            </p>
            <p>
              I also connect these workflows to Python APIs and applications, and test them against practical input conditions such as complex document layouts, reflections, noise, and lighting changes.
            </p>
          </EditorialBlock>
          <EditorialBlock className="editorial-panel">
            <h3>Selected strengths</h3>
            <ul className="feature-list">
              {strengths.map((item) => (
                <li key={item}><CheckCircle2 size={16} /> {item}</li>
              ))}
            </ul>
          </EditorialBlock>
        </div>

        <div className="content-grid about-grid top-gap-large">
          <EditorialBlock className="editorial-panel">
            <h3>Education</h3>
            <ul className="feature-list">
              {education.map((item) => (
                <li key={item.degree}><CheckCircle2 size={16} /> {item.degree} — {item.institution} ({item.note})</li>
              ))}
            </ul>
          </EditorialBlock>
          <EditorialBlock className="editorial-panel">
            <h3>Certifications & activities</h3>
            <ul className="feature-list">
              {certifications.map((item) => (
                <li key={item}><CheckCircle2 size={16} /> {item}</li>
              ))}
              {activities.map((item) => (
                <li key={item}><CheckCircle2 size={16} /> {item}</li>
              ))}
            </ul>
          </EditorialBlock>
        </div>
      </div>
    </section>
  );
}

function ExperiencePage() {
  return (
    <section className="page-section section">
      <div className="container narrow-container">
        <EditorialBlock className="page-header">
          <span className="eyebrow">Experience</span>
          <h1>AI and computer-vision work at Matwhiz Ingenuity.</h1>
        </EditorialBlock>
        <div className="timeline">
          {experience.map((item) => (
            <article key={item.company} className="timeline-item">
              <span className="timeline-period">{item.period}</span>
              <div className="timeline-content">
                <h2>{item.role}</h2>
                <p className="company-line"><Building2 size={15} /> {item.company}</p>
                <p className="muted">{item.location} · {item.summary}</p>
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
            </article>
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
        <EditorialBlock className="page-header">
          <span className="eyebrow">Skills</span>
          <h1>Languages, frameworks, and methods I use.</h1>
        </EditorialBlock>
        <div className="skills-index">
          {skillGroups.map((group, index) => (
            <div className="skills-row" key={group.category}>
              <span className="skills-number">{String(index + 1).padStart(2, '0')}</span>
              <h2>{group.category}</h2>
              <p>{group.items.join(' · ')}</p>
            </div>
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
        <EditorialBlock className="page-header">
          <span className="eyebrow">Projects</span>
          <h1>Examples of my work with documents, images, and machine learning.</h1>
        </EditorialBlock>

        <div className="filter-row" role="group" aria-label="Filter projects by area">
          {filters.map((filter) => (
            <button key={filter} type="button" aria-pressed={filter === activeFilter} className={filter === activeFilter ? 'filter-link active' : 'filter-link'} onClick={() => setActiveFilter(filter)}>
              {filter}
            </button>
          ))}
        </div>

        <ProjectIndex projects={visibleProjects} />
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

        {project.visual && (
          <figure className="project-visual">
            <img src={project.visual.src} alt={project.visual.alt} width={project.visual.width} height={project.visual.height} loading="eager" decoding="async" fetchPriority="low" />
            <figcaption>{project.visual.caption} · <a href={project.visual.sourceUrl} target="_blank" rel="noreferrer">View source repository</a></figcaption>
          </figure>
        )}

        <div className="project-detail-grid">
          <div className="detail-prose">
            <h3>Problem</h3>
            <p>{project.problem}</p>
            <h3>Overview</h3>
            <p>{project.overview}</p>
            <h3>My contribution</h3>
            <p>{project.contribution}</p>
          </div>

          <aside className="project-spec">
            <h3>Key features</h3>
            <ul className="feature-list">
              {project.keyFeatures.map((feature) => (
                <li key={feature}><CheckCircle2 size={16} /> {feature}</li>
              ))}
            </ul>
            <h3 className="spec-heading">Tools</h3>
            <p>{project.technologies.join(' · ')}</p>
          </aside>
        </div>

        <section className="architecture-card">
          <h3>Technical workflow</h3>
          <ol className="flow-diagram">
            {project.workflow.map((step, index) => (
              <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}

function CaseStudiesPage() {
  return (
    <section className="page-section section">
      <div className="container wide-container">
        <EditorialBlock className="page-header">
          <span className="eyebrow">Case studies</span>
          <h1>How I approach engineering problems from concept to deployment.</h1>
        </EditorialBlock>
        <div className="case-index">
          {caseStudies.map((study, index) => (
            <article key={study.slug} className="case-row">
              <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
              <div><h2>{study.title}</h2><p>{study.overview}</p></div>
              <Link to={`/case-studies/${study.slug}`} className="inline-link">
                Read <ArrowRight size={16} />
              </Link>
            </article>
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
          <p className="eyebrow">Case study / {study.slug}</p>
          <h1>{study.title}</h1>
        </div>

        <div className="project-detail-grid">
          <div className="detail-prose">
            <h3>Background</h3>
            <p>{study.overview}</p>
            <h3>Challenge</h3>
            <p>{study.challenge}</p>
          </div>
          <div className="detail-prose">
            <h3>Solution</h3>
            <p>{study.solution}</p>
            <h3>Outcome</h3>
            <p>{study.outcome}</p>
          </div>
        </div>

        <section className="architecture-card">
          <h3>Engineering approach</h3>
          <div className="layer-stack">
            <div><BrainCircuit size={18} /> AI / ML Engineering</div>
            <div><Cpu size={18} /> Computer Vision</div>
            <div><Code2 size={18} /> Software Engineering</div>
            <div><Cloud size={18} /> Cloud & Deployment</div>
          </div>
        </section>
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
        <EditorialBlock className="page-header contact-copy">
          <span className="eyebrow">Contact</span>
          <h1>Have a project or question? Get in touch.</h1>
          <div className="contact-list">
            <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Globe size={16} /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer"><GitBranch size={16} /> GitHub</a>
            <span><MapPin size={16} /> {profile.location}</span>
          </div>
        </EditorialBlock>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
          noValidate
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
        </form>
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
