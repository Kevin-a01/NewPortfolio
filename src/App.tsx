import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUp, ArrowUpRight, Braces, Code2, Database, Eye, FileText, Github, GraduationCap, Layers, Linkedin, Mail, MapPin, Menu, X } from 'lucide-react'
import { asset, profile, skills } from './data/profile'
import type { Language } from './data/profile'
import { projects } from './data/projects'
import type { Category, Project } from './data/projects'
import { documents, experience } from './data/experience'
import type { DocumentItem } from './data/experience'
import { ProjectCover } from './components/ProjectCover'
import { Reveal } from './components/Reveal'
import { Modal } from './components/Modal'

const copy = {
  en: {
    work: 'Work', about: 'About', credentials: 'Credentials', contact: 'Contact', home: 'Home', location: 'Halmstad, Sweden',
    explore: 'Explore my work', cv: 'View CV', scroll: 'Scroll to explore', projects: 'Selected work', projectsDesc: 'A collection of projects built through my education and in my own time.',
    all: 'All projects', fullstack: 'Fullstack', frontend: 'Frontend', team: 'Team project', filters: 'Filter projects',
    details: 'Project details', source: 'Source code', demo: 'Live demo', technologies: 'Technologies', overview: 'Overview', coverNotice: 'Project cover illustration',
    aboutTitle: 'Curious by nature.\nDeveloper by choice.', aboutSub: 'About me', skillTitle: 'My toolkit', experience: 'Experience & education',
    credentialsTitle: 'A little more about my journey.', credentialsDesc: 'View or download my CV and degree certificate.',
    view: 'Preview', download: 'Download', close: 'Close', contactTitle: 'Let’s build\nsomething together.', contactDesc: 'Interested in working together or want to learn more about my projects? Let’s get in touch.',
    email: 'Send me an email', footer: 'Designed & developed by Kevin Andersson.', top: 'Back to top', menu: 'Open navigation',
  },
  sv: {
    work: 'Projekt', about: 'Om mig', credentials: 'Meriter', contact: 'Kontakt', home: 'Hem', location: 'Halmstad, Sverige',
    explore: 'Utforska mina projekt', cv: 'Visa CV', scroll: 'Scrolla för att upptäcka', projects: 'Utvalda projekt', projectsDesc: 'Projekt som jag byggt under min utbildning och på fritiden.',
    all: 'Alla projekt', fullstack: 'Fullstack', frontend: 'Frontend', team: 'Grupprojekt', filters: 'Filtrera projekt',
    details: 'Projektdetaljer', source: 'Källkod', demo: 'Live-demo', technologies: 'Tekniker', overview: 'Översikt', coverNotice: 'Projektillustration',
    aboutTitle: 'Nyfiken av naturen.\nUtvecklare av eget val.', aboutSub: 'Om mig', skillTitle: 'Mina verktyg', experience: 'Erfarenhet & utbildning',
    credentialsTitle: 'Lite mer om min resa.', credentialsDesc: 'Visa eller ladda ner mitt CV och examensbevis.',
    view: 'Förhandsvisa', download: 'Ladda ner', close: 'Stäng', contactTitle: 'Låt oss bygga\nnågot tillsammans.', contactDesc: 'Vill du samarbeta eller veta mer om mina projekt? Hör gärna av dig.',
    email: 'Skicka ett mejl', footer: 'Designad & utvecklad av Kevin Andersson.', top: 'Till toppen', menu: 'Öppna navigation',
  },
}

const getSelection = () => {
  const hash = window.location.hash
  if (hash.startsWith('#project/')) return { kind: 'project' as const, id: hash.slice(9) }
  if (hash.startsWith('#document/')) return { kind: 'document' as const, id: hash.slice(10) }
  return null
}

type Filter = 'all' | Category
const filters: Filter[] = ['all', 'fullstack', 'frontend', 'team']
const sections = ['work', 'about', 'credentials', 'contact'] as const

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('portfolio-language') === 'sv' ? 'sv' : 'en' } catch { return 'en' }
  })
  const t = copy[language]
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')
  const [active, setActive] = useState('')
  const [selection, setSelection] = useState(getSelection)
  const [scrolled, setScrolled] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const project = selection?.kind === 'project' ? projects.find(p => p.slug === selection.id) : undefined
  const doc = selection?.kind === 'document' ? documents.find(d => d.id === selection.id) : undefined
  const modalOpen = Boolean(project || doc)

  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('portfolio-language', language) } catch { /* optional preference */ }
  }, [language])

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ autoRaf: true, duration: 1.15, smoothWheel: true })
    lenisRef.current = lenis
    return () => { lenis.destroy(); lenisRef.current = null }
  }, [reduced])

  useEffect(() => {
    if (modalOpen) lenisRef.current?.stop()
    else lenisRef.current?.start()
  }, [modalOpen])

  useEffect(() => {
    const update = () => {
      setSelection(getSelection())
      setMenu(false)
    }
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      let current = ''
      for (const id of sections) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.38) current = id
      }
      setActive(current)
    }
    const onKeys = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false) }
    window.addEventListener('hashchange', update)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeys)
    if (window.location.hash && !getSelection()) {
      const target = document.getElementById(window.location.hash.slice(1))
      const heading = target?.querySelector('.section-heading, .contact-card') ?? target
      if (heading) requestAnimationFrame(() => heading.scrollIntoView({ behavior: 'instant' }))
    }
    onScroll()
    return () => {
      window.removeEventListener('hashchange', update)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeys)
    }
  }, [])

  const jump = (id: string) => {
    setMenu(false)
    if (window.location.hash !== '#' + id) {
      history.pushState(null, '', '#' + id)
      setSelection(null)
    }
    requestAnimationFrame(() => {
      // Let the mobile menu collapse before measuring the target.
      lenisRef.current?.scrollTo(window.scrollY, { immediate: true, force: true })
      const behavior = reduced ? 'instant' : 'smooth'
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior })
        return
      }
      const section = document.getElementById(id)
      const target = section?.querySelector('.section-heading, .contact-card') ?? section
      target?.scrollIntoView({ behavior, block: 'start' })
    })
  }

  const open = (hash: string) => {
    history.pushState({ portfolioModal: true }, '', hash)
    setSelection(getSelection())
  }
  const close = () => {
    const returnHash = selection?.kind === 'project' ? '#work' : '#credentials'
    if (history.state?.portfolioModal) {
      history.back()
      setSelection(null)
    } else {
      history.replaceState(null, '', returnHash)
      setSelection(null)
      requestAnimationFrame(() => {
        lenisRef.current?.start()
        const section = document.getElementById(returnHash.slice(1))
        const heading = section?.querySelector('.section-heading') ?? section
        heading?.scrollIntoView({ behavior: 'instant' })
      })
    }
  }

  const visible = filter === 'all' ? projects : projects.filter(p => p.category === filter)
  const navLink = (id: string, label: string) =>
    <a key={id} href={'#'+id} className={active === id ? 'nav-active' : ''} aria-current={active === id ? 'location' : undefined} onClick={e => {e.preventDefault(); jump(id)}}>{label}</a>
  const modalLink = (event: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    open(hash)
  }

  return <>
    <a className="skip-link" href="#work">{language === 'en' ? 'Skip to content' : 'Hoppa till innehåll'}</a>
    <motion.div className="progress-bar" style={{ scaleX: scrollYProgress }} />
    <header className={'site-header '+(scrolled ? 'scrolled' : '')}>
      <nav className="shell nav-inner" aria-label={language === 'en' ? 'Main navigation' : 'Huvudnavigation'}>
        <a className="wordmark" href="#home" aria-label="Kevin Andersson — home" onClick={e => {e.preventDefault(); jump('home')}}>ka<span>.</span></a>
        <div className="nav-links">{sections.map(id=>navLink(id,t[id]))}</div>
        <div className="nav-right">
          <div className="language-switch" aria-label={language === 'en' ? 'Language' : 'Språk'}>
            <button onClick={()=>setLanguage('en')} aria-pressed={language === 'en'}>EN</button>
            <span>/</span>
            <button onClick={()=>setLanguage('sv')} aria-pressed={language === 'sv'}>SV</button>
          </div>
          <a className="nav-github icon-btn" href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={21}/></a>
          <button className="menu-toggle icon-btn" aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? t.close : t.menu} onClick={()=>setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
        </div>
      </nav>
      {menu && <div id="mobile-nav" className="mobile-nav shell">{sections.map(id=>navLink(id,t[id]))}<a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a></div>}
    </header>

    <main>
      <section id="home" className="hero shell">
        <div className="hero-main">
          <motion.div className="hero-content" initial={reduced ? false : {opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
            <div className="hero-location"><span className="location-dot"/><MapPin size={14}/>{t.location}</div>
            <h1>{profile.name.split(' ')[0]}<br/><span>{profile.name.split(' ').slice(1).join(' ')}<span className="name-dot">.</span></span></h1>
            <p className="hero-role">{profile.role[language]}</p>
            <p className="hero-intro">{profile.intro[language]}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work" onClick={e=>{e.preventDefault();jump('work')}}>{t.explore}<ArrowDown size={18}/></a>
              <a className="btn btn-secondary" href="#document/cv" onClick={e=>modalLink(e,'#document/cv')}><FileText size={17}/>{t.cv}<ArrowUpRight size={16}/></a>
            </div>
          </motion.div>
          <motion.div className="hero-art" aria-hidden="true" initial={reduced ? false : { opacity:0, scale:.92 }} animate={{opacity:1,scale:1}} transition={{duration:1.15,delay:reduced ? 0 : .12}}>
            <div className="art-inner">
              <div className="hero-art-grid"/>
              <div className="hero-orbit orbit-1"/><div className="hero-orbit orbit-2"/><div className="hero-orbit orbit-3"/>
              <div className="orbit-tracer"><i/></div>
              <div className="hero-core">
                <div className="core-glow"/>
                <div className="monogram"><span>K</span><span>A<span className="monogram-dot">.</span></span></div>
              </div>
              <div className="art-corner top-left"/><div className="art-corner top-right"/><div className="art-corner bottom-left"/><div className="art-corner bottom-right"/>
              <div className="art-code"><Code2 size={18}/><span>React / Next.js / TS</span></div>
            </div>
          </motion.div>
        </div>
        <div className="hero-bottom">
          <button className="scroll-cue" onClick={()=>jump('work')}><span className="scroll-icon"><ArrowDown size={16}/></span>{t.scroll}</button>
          <div className="social-inline"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/>GitHub <ArrowUpRight size={13}/></a><span/><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/>LinkedIn <ArrowUpRight size={13}/></a></div>
        </div>
      </section>

      <section id="work" className="section shell">
        <Reveal className="section-heading">
          <div><p className="section-kicker"><span/>Portfolio</p><h2>{t.projects}<span className="accent">.</span></h2></div>
          <p>{t.projectsDesc}</p>
        </Reveal>
        <Reveal className="filter-row">
          <div className="filters" aria-label={t.filters}>{filters.map(f=><button key={f} onClick={()=>setFilter(f)} aria-pressed={filter === f} className={filter === f ? 'selected' : ''}>{t[f]}</button>)}</div>
          <span className="project-count" aria-live="polite">{String(visible.length).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span>
        </Reveal>
        <div className="project-grid">
          {visible.map((p,i)=><Reveal key={p.slug} delay={(i%2)*.07} className="project-item">
            <a className="project-card" href={'#project/'+p.slug} onClick={e=>modalLink(e,'#project/'+p.slug)}>
              <div className="cover-wrap"><ProjectCover project={p}/><div className="project-arrow"><ArrowUpRight size={22}/></div></div>
              <div className="project-card-content">
                <p className="project-type">{p.type[language]}</p>
                <h3>{p.title}</h3>
                <p className="project-description">{p.description[language]}</p>
                <div className="tags">{p.technologies.slice(0,4).map(tech=><span key={tech}>{tech}</span>)}{p.technologies.length>4&&<span>+{p.technologies.length-4}</span>}</div>
              </div>
            </a>
          </Reveal>)}
        </div>
      </section>

      <section id="about" className="section about-section shell">
        <Reveal className="section-heading about-heading">
          <div><p className="section-kicker"><span/>{t.aboutSub}</p><h2>{t.aboutTitle.split('\n').map((line,i)=><span className={i===1?'muted-heading':''} key={line}>{line}<br/></span>)}</h2></div>
          <p>{profile.about[language]}</p>
        </Reveal>
        <Reveal>
          <h3 className="mini-heading">{t.skillTitle}</h3>
          <div className="skills-grid">
            {skills.map((item,i)=>{
              const Icon = [Layers, Database, Braces][i]
              return <article className="skill-card" key={i}><div className="skill-icon"><Icon size={22}/></div><h4>{item.title[language]}</h4><div className="tags skill-tags">{item.items.map(x=><span key={x}>{x}</span>)}</div></article>
            })}
          </div>
        </Reveal>
        <Reveal className="experience-block">
          <h3 className="mini-heading">{t.experience}</h3>
          <div className="timeline">
            {experience.map((e,i)=><article className="timeline-entry" key={i}><div className="timeline-date"><span/>{e.period[language]}</div><div className="timeline-info"><h4>{e.title[language]}</h4><p className="timeline-org">{e.organization}{e.location?' · '+e.location:''}</p><p>{e.description[language]}</p></div></article>)}
          </div>
        </Reveal>
      </section>

      <section id="credentials" className="section shell">
        <Reveal className="section-heading">
          <div><p className="section-kicker"><span/>{t.credentials}</p><h2>{t.credentialsTitle}</h2></div><p>{t.credentialsDesc}</p>
        </Reveal>
        <div className="document-grid">
          {documents.map((d,i)=><Reveal key={d.id} delay={i*.08}>
            <article className="document-card">
              <div className="document-graphic"><div className="document-back"/>{d.preview && <img src={asset(d.preview)} alt="" loading="lazy"/>}<div className="document-icon">{d.kind === 'cv' ? <FileText size={22}/> : <GraduationCap size={24}/>}</div></div>
              <div className="document-info"><span className="document-format">{d.format}</span><h3>{d.title[language]}</h3><p>{d.description[language]}</p><div className="document-actions"><a className="btn btn-secondary doc-btn" href={'#document/'+d.id} onClick={e=>modalLink(e,'#document/'+d.id)}><Eye size={16}/>{t.view}</a><a className="icon-btn download-btn" href={asset(d.file)} download={d.file.split('/').pop()} aria-label={t.download+' '+d.title[language]} title={t.download}><ArrowDownToLine size={19}/></a></div></div>
            </article>
          </Reveal>)}
        </div>
      </section>

      <section id="contact" className="contact-section shell">
        <Reveal className="contact-card">
          <div className="contact-left"><p className="section-kicker"><span/>{t.contact}</p><h2>{t.contactTitle.split('\n').map(s=><span key={s}>{s}<br/></span>)}</h2><p>{t.contactDesc}</p><a className="btn btn-primary contact-btn" href={'mailto:'+profile.email}><Mail size={18}/>{t.email}<ArrowUpRight size={18}/></a></div>
          <div className="contact-right">
            <a href={profile.github} target="_blank" rel="noreferrer"><span><Github size={22}/>GitHub</span><ArrowUpRight size={21}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span><Linkedin size={22}/>LinkedIn</span><ArrowUpRight size={21}/></a>
            <div><MapPin size={19}/>{t.location}</div>
          </div>
        </Reveal>
      </section>
    </main>
    <footer className="shell site-footer"><div><a className="wordmark small-logo" href="#home" onClick={e=>{e.preventDefault();jump('home')}}>ka<span>.</span></a><span>{t.footer}</span></div><button onClick={()=>jump('home')}>{t.top}<ArrowUp size={16}/></button></footer>

    {project && <Modal title={t.details} closeLabel={t.close} onClose={close}><ProjectDetail project={project} language={language}/></Modal>}
    {doc && <Modal title={doc.title[language]} closeLabel={t.close} onClose={close}><DocumentDetail doc={doc} language={language}/></Modal>}
  </>
}

function ProjectDetail({ project, language }: {project:Project; language:Language}) {
  const t=copy[language]
  return <div className="project-detail">
    <ProjectCover project={project}/>
    {!project.image && <p className="cover-note">{t.coverNotice}</p>}
    <div className="detail-text"><p className="project-type">{project.type[language]}</p><h2>{project.title}</h2><p>{project.description[language]}</p><h3>{t.overview}</h3><p>{project.details[language]}</p><h3>{t.technologies}</h3><div className="tags">{project.technologies.map(tech=><span key={tech}>{tech}</span>)}</div><div className="detail-actions">{project.github && <a className="btn btn-primary" href={project.github} target="_blank" rel="noreferrer"><Github size={18}/>{t.source}<ArrowUpRight size={16}/></a>}{project.demo && <a className="btn btn-secondary" href={project.demo} target="_blank" rel="noreferrer">{t.demo}<ArrowRight size={18}/></a>}</div></div>
  </div>
}

function DocumentDetail({ doc, language }: {doc:DocumentItem; language:Language}) {
  const t=copy[language]
  return <div className="document-detail"><div className="document-detail-actions"><p>{doc.description[language]}</p><a className="btn btn-primary" href={asset(doc.file)} download={doc.file.split('/').pop()}><ArrowDownToLine size={17}/>{t.download} {doc.format}</a></div>{doc.preview ? <img src={asset(doc.preview)} alt={doc.title[language]}/> : <a className="btn btn-secondary" href={asset(doc.file)} target="_blank" rel="noreferrer">{t.view}<ArrowUpRight size={17}/></a>}</div>
}

export default App
