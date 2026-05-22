import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  AtSign,
  Blend,
  Braces,
  Brush,
  Building2,
  Code2,
  Cpu,
  ExternalLink,
  Flag,
  Globe,
  Handshake,
  Layers,
  Lightbulb,
  Mail,
  Menu,
  Palette,
  Sparkles,
  Users,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { InteractiveCursor } from './components/InteractiveCursor'
import { ParticleField } from './components/ParticleField'

gsap.registerPlugin(ScrollTrigger)

type ThemeMode = 'dark' | 'light'

type Skill = {
  name: string
  icon: LucideIcon
}

type Project = {
  title: string
  summary: string
  tags: string[]
}

const rotatingRoles = [
  'Engineer',
  'Designer',
  'Builder',
  'Leader',
  'Creative Technologist',
]

const navItems = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'creative-lab', label: 'Creative Lab', href: '#creative-lab' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

const skills: Skill[] = [
  { name: 'HTML', icon: Code2 },
  { name: 'CSS', icon: Palette },
  { name: 'JavaScript', icon: Braces },
  { name: 'C#', icon: Cpu },
  { name: '.NET', icon: Workflow },
  { name: 'UI/UX', icon: Layers },
  { name: 'Graphic Design', icon: Brush },
  { name: 'Branding', icon: Blend },
  { name: 'Leadership', icon: Flag },
  { name: 'Team Coordination', icon: Users },
  { name: 'Problem Solving', icon: Lightbulb },
  { name: 'Front-End Development', icon: Globe },
]

const projects: Project[] = [
  {
    title: 'Sudanese Students Union Website',
    summary:
      'Digital union presence with strong communication architecture, member-centered structure, and cultural identity layers.',
    tags: ['Web', 'Community', 'Leadership'],
  },
  {
    title: 'Student Service Platform',
    summary:
      'A service network concept for students to exchange skills and support through structured service pathways.',
    tags: ['Platform', 'Nodes', 'UX'],
  },
  {
    title: 'Windows Forms Applications',
    summary:
      'Desktop software concepts focused on C#/.NET logic, clear workflows, and practical interface engineering.',
    tags: ['C#', '.NET', 'Desktop'],
  },
  {
    title: 'Graphic Design Portfolio',
    summary:
      'Editorial posters, visual systems, and modern composition studies with typography-driven storytelling.',
    tags: ['Design', 'Poster', 'Typography'],
  },
  {
    title: 'Branding & Social Media Campaigns',
    summary:
      'Brand boards, campaign visuals, and social card systems built for clarity, reach, and message consistency.',
    tags: ['Branding', 'Campaign', 'Social'],
  },
]

function ProjectCover({ title }: { title: string }) {
  if (title.includes('Sudanese Students Union')) {
    return (
      <div className="project-art project-art-sudan">
        <svg viewBox="0 0 400 240" aria-hidden>
          <rect x="0" y="0" width="400" height="240" rx="20" fill="url(#sudanBg)" />
          <defs>
            <linearGradient id="sudanBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#111111" />
              <stop offset="55%" stopColor="#7D0018" />
              <stop offset="100%" stopColor="#C62828" />
            </linearGradient>
          </defs>
          <circle cx="88" cy="120" r="38" fill="rgba(248,248,248,0.16)" />
          <circle cx="160" cy="90" r="28" fill="rgba(212,160,23,0.28)" />
          <circle cx="230" cy="134" r="34" fill="rgba(29,78,216,0.28)" />
          <path d="M64 138C102 102 140 94 182 117" stroke="#F8F8F8" strokeWidth="3" fill="none" />
          <path d="M180 117C215 140 250 143 292 118" stroke="#F8F8F8" strokeWidth="3" fill="none" />
          <rect x="282" y="54" width="74" height="44" rx="10" fill="rgba(248,248,248,0.14)" />
        </svg>
      </div>
    )
  }

  if (title.includes('Student Service Platform')) {
    return (
      <div className="project-art project-art-network">
        <svg viewBox="0 0 400 240" aria-hidden>
          <rect x="0" y="0" width="400" height="240" rx="20" fill="url(#networkBg)" />
          <defs>
            <linearGradient id="networkBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0A1022" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          {[
            [72, 72],
            [148, 52],
            [202, 108],
            [280, 68],
            [330, 132],
            [128, 164],
            [254, 172],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="#F8F8F8" />
          ))}
          <g stroke="rgba(248,248,248,0.55)" strokeWidth="2">
            <line x1="72" y1="72" x2="148" y2="52" />
            <line x1="148" y1="52" x2="202" y2="108" />
            <line x1="202" y1="108" x2="280" y2="68" />
            <line x1="280" y1="68" x2="330" y2="132" />
            <line x1="202" y1="108" x2="128" y2="164" />
            <line x1="202" y1="108" x2="254" y2="172" />
          </g>
          <rect x="40" y="182" width="86" height="30" rx="8" fill="rgba(248,248,248,0.2)" />
          <rect x="142" y="182" width="86" height="30" rx="8" fill="rgba(248,248,248,0.18)" />
          <rect x="244" y="182" width="116" height="30" rx="8" fill="rgba(248,248,248,0.16)" />
        </svg>
      </div>
    )
  }

  if (title.includes('Windows Forms')) {
    return (
      <div className="project-art project-art-winforms">
        <svg viewBox="0 0 400 240" aria-hidden>
          <rect x="0" y="0" width="400" height="240" rx="20" fill="#0D132A" />
          <rect x="40" y="42" width="320" height="156" rx="12" fill="#132245" stroke="#3A5EA7" />
          <rect x="40" y="42" width="320" height="28" rx="12" fill="#1F3361" />
          <circle cx="58" cy="56" r="4" fill="#F8F8F8" />
          <circle cx="72" cy="56" r="4" fill="#D4A017" />
          <circle cx="86" cy="56" r="4" fill="#C62828" />
          <rect x="60" y="86" width="94" height="16" rx="5" fill="#27437C" />
          <rect x="60" y="114" width="148" height="12" rx="5" fill="#304E89" />
          <rect x="60" y="136" width="124" height="12" rx="5" fill="#304E89" />
          <rect x="232" y="86" width="108" height="80" rx="8" fill="#1B2F5D" />
          <path d="M246 150L268 124L286 142L322 102" stroke="#D4A017" strokeWidth="3" fill="none" />
        </svg>
      </div>
    )
  }

  if (title.includes('Graphic Design')) {
    return (
      <div className="project-art project-art-design">
        <svg viewBox="0 0 400 240" aria-hidden>
          <rect x="0" y="0" width="400" height="240" rx="20" fill="#111111" />
          <rect x="40" y="36" width="92" height="76" rx="8" fill="#C62828" />
          <rect x="144" y="36" width="92" height="76" rx="8" fill="#1D4ED8" />
          <rect x="248" y="36" width="112" height="76" rx="8" fill="#D4A017" />
          <rect x="40" y="124" width="152" height="80" rx="8" fill="#F7F3EA" />
          <rect x="204" y="124" width="156" height="80" rx="8" fill="#7D0018" />
          <text x="58" y="168" fill="#111111" fontSize="28" fontWeight="700">
            AA
          </text>
          <text x="226" y="172" fill="#F8F8F8" fontSize="14" fontWeight="600">
            TYPO / GRID / FORM
          </text>
        </svg>
      </div>
    )
  }

  return (
    <div className="project-art project-art-branding">
      <svg viewBox="0 0 400 240" aria-hidden>
        <rect x="0" y="0" width="400" height="240" rx="20" fill="#1A1022" />
        <rect x="36" y="32" width="100" height="72" rx="10" fill="#C62828" />
        <rect x="148" y="32" width="100" height="72" rx="10" fill="#D4A017" />
        <rect x="260" y="32" width="104" height="72" rx="10" fill="#1D4ED8" />
        <rect x="36" y="118" width="328" height="88" rx="14" fill="rgba(248,248,248,0.12)" />
        <rect x="52" y="136" width="86" height="48" rx="8" fill="#F8F8F8" />
        <rect x="152" y="136" width="86" height="48" rx="8" fill="#F7F3EA" />
        <rect x="252" y="136" width="96" height="48" rx="8" fill="#EEE2CC" />
      </svg>
    </div>
  )
}

function CreativeLabCard({ title, variant }: { title: string; variant: number }) {
  return (
    <article className="lab-card">
      <div className={`lab-art lab-art-${variant}`}>
        <div className="lab-shape a" />
        <div className="lab-shape b" />
        <div className="lab-shape c" />
        <div className="lab-grid" />
      </div>
      <h4>{title}</h4>
    </article>
  )
}

function App() {
  const prefersReducedMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const [roleIndex, setRoleIndex] = useState(0)
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const stored = localStorage.getItem('ahmed-theme')
    return stored === 'light' ? 'light' : 'dark'
  })
  const [activeSection, setActiveSection] = useState('about')
  const [profileFailed, setProfileFailed] = useState(false)

  const appRef = useRef<HTMLDivElement | null>(null)
  const timelineLineRef = useRef<HTMLSpanElement | null>(null)

  const creativeLab = useMemo(
    () => [
      'Abstract Poster Systems',
      'Brand Identity Cards',
      'Color Palette Architectures',
      'Typography Experiments',
      'UI Concept Frames',
      'Motion Design Boards',
    ],
    [],
  )

  useEffect(() => {
    const timeout = window.setTimeout(() => setShowIntro(false), 1300)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length)
    }, 2200)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    document.body.dataset.theme = theme
    localStorage.setItem('ahmed-theme', theme)
  }, [theme])

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight
      const value = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0
      document.documentElement.style.setProperty('--scroll-progress', `${value}%`)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.2, 0.5, 0.8] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!appRef.current || prefersReducedMotion) return

    const magneticItems =
      appRef.current.querySelectorAll<HTMLElement>('[data-magnetic="true"]')
    const cleanups: Array<() => void> = []

    magneticItems.forEach((item) => {
      const onMove = (event: PointerEvent) => {
        const rect = item.getBoundingClientRect()
        const x = event.clientX - rect.left - rect.width / 2
        const y = event.clientY - rect.top - rect.height / 2
        item.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`
      }

      const onLeave = () => {
        item.style.transform = ''
      }

      item.addEventListener('pointermove', onMove)
      item.addEventListener('pointerleave', onLeave)
      cleanups.push(() => {
        item.removeEventListener('pointermove', onMove)
        item.removeEventListener('pointerleave', onLeave)
      })
    })

    return () => {
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [prefersReducedMotion])

  useEffect(() => {
    if (!appRef.current || prefersReducedMotion) return

    const context = gsap.context(() => {
      gsap.from('.project-card', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#projects',
          start: 'top 76%',
        },
      })

      gsap.from('.skill-item', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.03,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 78%',
        },
      })

      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#experience',
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: 0.8,
            },
          },
        )
      }
    }, appRef)

    return () => context.revert()
  }, [prefersReducedMotion])

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--mx', `${event.clientX}px`)
      document.documentElement.style.setProperty('--my', `${event.clientY}px`)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  return (
    <div ref={appRef} className="app-root">
      <InteractiveCursor />
      <ParticleField />
      <div className="noise-layer pointer-events-none fixed inset-0 z-[1]" aria-hidden />
      <div className="ambient-planes pointer-events-none fixed inset-0 z-[2]" aria-hidden />
      <div className="cursor-glow pointer-events-none fixed inset-0 z-[3]" aria-hidden />
      <div className="scroll-progress-bar fixed left-0 top-0 z-[130]" aria-hidden />

      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
            className="intro-screen fixed inset-0 z-[150] flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="kicker">Futuristic Identity</p>
              <h1 className="intro-title">Ahmed Ali</h1>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="top-nav">
        <div className="container-xl nav-inner">
          <a href="#hero" className="brand">
            <span className="brand-mark">
              <img src="/profile.jpg" alt="Ahmed Ali" />
            </span>
            <span className="brand-text">Ahmed Ali</span>
          </a>

          <nav className="desktop-nav">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={activeSection === item.id ? 'nav-link active' : 'nav-link'}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              data-magnetic="true"
              className="icon-button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle theme"
            >
              <Sparkles size={16} />
            </button>
            <button
              type="button"
              data-magnetic="true"
              className="icon-button mobile-only"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mobile-nav"
            >
              <div className="container-xl mobile-nav-inner">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={activeSection === item.id ? 'mobile-link active' : 'mobile-link'}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="main-content">
        <section id="hero" className="section hero-section">
          <div className="container-xl hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8 }}
            >
              <p className="kicker">
                Software Engineering Student | Graphic Designer | Front-End Developer |
                Secretary General
              </p>
              <h2 className="hero-title">Ahmed Ali</h2>
              <div className="role-rotator">
                <span>I am a</span>
                <div className="role-slot">
                  <AnimatePresence mode="wait">
                    <motion.strong
                      key={rotatingRoles[roleIndex]}
                      initial={{ y: 28, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -28, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      {rotatingRoles[roleIndex]}
                    </motion.strong>
                  </AnimatePresence>
                </div>
              </div>
              <p className="body-copy">
                I transform ideas into digital experiences, systems, and communities.
                This portfolio reflects a personal brand built on code, design,
                leadership, and meaningful impact.
              </p>
              <div className="cta-row">
                <a href="#about" data-magnetic="true" className="btn btn-primary">
                  Explore My World <ArrowRight size={15} />
                </a>
                <a href="#projects" data-magnetic="true" className="btn btn-soft">
                  View Projects <ExternalLink size={15} />
                </a>
                <a href="#contact" data-magnetic="true" className="btn btn-soft">
                  Contact Me <Mail size={15} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8 }}
              className="hero-visual"
            >
              <div className="profile-frame surface">
                {!profileFailed ? (
                  <img
                    src="/profile.jpg"
                    alt="Ahmed Ali profile"
                    onError={() => setProfileFailed(true)}
                  />
                ) : (
                  <div className="profile-fallback" aria-label="Fallback avatar">
                    <Users size={52} />
                  </div>
                )}
              </div>
              <div className="hero-stat surface">
                <Zap size={14} />
                <span>Visionary. Creative. Disciplined.</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container-xl about-grid">
            <div>
              <p className="kicker">About</p>
              <h3 className="section-title">
                Building systems, identities, and communities.
              </h3>
            </div>
            <div>
              <p className="body-copy">
                Ahmed Ali combines software engineering, visual design, and student
                leadership to build modern digital platforms. As Secretary General of
                the Sudanese Students Union, he leads coordinated initiatives and
                strengthens student communication systems.
              </p>
              <p className="body-copy">
                His work is driven by innovation, creative execution, and community
                impact, translating ambitious ideas into practical products and clear
                visual narratives.
              </p>
              <div className="stats-grid">
                {[
                  { label: 'Student Leader', value: '01', icon: Flag },
                  { label: 'Web Projects', value: '12+', icon: Code2 },
                  { label: 'Design Works', value: '50+', icon: Palette },
                  { label: 'Community Initiatives', value: '08+', icon: Handshake },
                ].map((item) => (
                  <div key={item.label} className="surface stat-card">
                    <item.icon size={16} />
                    <p>{item.value}</p>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container-xl">
            <p className="kicker">Skills</p>
            <h3 className="section-title">Engineering, design, and leadership toolkit.</h3>
            <div className="skills-grid">
              {skills.map((skill) => (
                <motion.article
                  key={skill.name}
                  whileHover={{ y: -5 }}
                  className="surface skill-item"
                >
                  <skill.icon size={18} />
                  <h4>{skill.name}</h4>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container-xl">
            <p className="kicker">Projects</p>
            <h3 className="section-title">
              Futuristic product reveals generated fully with code.
            </h3>
            <div className="projects-grid">
              {projects.map((project) => (
                <article key={project.title} className="surface project-card">
                  <ProjectCover title={project.title} />
                  <div className="project-body">
                    <h4>{project.title}</h4>
                    <p>{project.summary}</p>
                    <ul>
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container-xl">
            <p className="kicker">Experience</p>
            <h3 className="section-title">Cinematic leadership timeline.</h3>
            <div className="timeline-wrap">
              <span className="timeline-track" />
              <span ref={timelineLineRef} className="timeline-progress" />
              {[
                {
                  title: 'Secretary General',
                  org: 'Sudanese Students Union',
                  text: 'Coordinating student initiatives, communication channels, and community operations.',
                  icon: Building2,
                },
                {
                  title: 'Graphic Designer',
                  org: 'Freelance / Student Projects',
                  text: 'Designing campaign visuals, posters, brand identity systems, and digital assets.',
                  icon: Brush,
                },
                {
                  title: 'Software Engineering Student',
                  org: 'Cyprus International University',
                  text: 'Building technical depth in front-end development, software design, and system thinking.',
                  icon: Cpu,
                },
              ].map((item) => (
                <article key={item.title} className="surface timeline-item">
                  <item.icon size={16} />
                  <h4>{item.title}</h4>
                  <small>{item.org}</small>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="creative-lab" className="section">
          <div className="container-xl">
            <p className="kicker">Creative Lab</p>
            <h3 className="section-title">
              Gallery rebuilt as generated visual experiments (HTML/CSS/SVG only).
            </h3>
            <div className="lab-grid">
              {creativeLab.map((title, index) => (
                <CreativeLabCard key={title} title={title} variant={(index % 6) + 1} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container-xl contact-grid">
            <div>
              <p className="kicker">Contact</p>
              <h3 className="section-title">Let’s build meaningful digital impact.</h3>
              <p className="body-copy">
                Open to collaboration in front-end engineering, visual design systems,
                and student-focused product initiatives.
              </p>
              <div className="contact-list">
                <a
                  href="https://www.linkedin.com/in/ahmed-ali-879a571ab/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface contact-link"
                >
                  <Users size={15} />
                  <span>LinkedIn</span>
                  <ArrowRight size={15} />
                </a>
                <a
                  href="https://github.com/A7med3li12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface contact-link"
                >
                  <Code2 size={15} />
                  <span>GitHub</span>
                  <ArrowRight size={15} />
                </a>
                <a href="mailto:A7med3li2001@gmail.com" className="surface contact-link">
                  <Mail size={15} />
                  <span>Email</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            <motion.form
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="surface form-panel"
            >
              <label>
                <span>Name</span>
                <input type="text" placeholder="Your name" />
              </label>
              <label>
                <span>Email</span>
                <input type="email" placeholder="your@email.com" />
              </label>
              <label>
                <span>Message</span>
                <textarea placeholder="Tell me about your idea..." />
              </label>
              <button type="button" data-magnetic="true" className="btn btn-primary full">
                Send Message <AtSign size={15} />
              </button>
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container-xl footer-inner">
          <div className="brand">
            <span className="brand-mark">
              <img src="/profile.jpg" alt="Ahmed Ali" />
            </span>
            <span className="brand-text">Ahmed Ali</span>
          </div>
          <div className="footer-links">
            <a
              href="https://www.linkedin.com/in/ahmed-ali-879a571ab/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="icon-button"
            >
              <Users size={15} />
            </a>
            <a
              href="https://github.com/A7med3li12"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="icon-button"
            >
              <Code2 size={15} />
            </a>
            <a
              href="mailto:A7med3li2001@gmail.com"
              aria-label="Email"
              title="Email"
              className="icon-button"
            >
              <Mail size={15} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
