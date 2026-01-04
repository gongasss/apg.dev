import './App.css'
import { useState } from 'react'
import { translations, type Lang } from './i18n'

type Messages = (typeof translations)[Lang]

function LangSwitcher({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="lang-switch">
      {(['es', 'en'] as Lang[]).map((l) => (
        <button
          key={l}
          className={lang === l ? 'active' : ''}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

function Hero({ t }: { t: Messages }) {
  return (
    <section className="section hero">
      <div className="container">
        <p className="eyebrow">{t.hello}</p>
        <h1>{t.name}</h1>
        <p className="lead">{t.role}</p>
        <div className="cta">
          <a className="btn primary" href="#">{t.cv}</a>
          <a className="btn ghost" href="#contacto">{t.contact}</a>
        </div>
      </div>
    </section>
  )
}

function Highlights({ t }: { t: Messages }) {
  return (
    <section className="section">
      <div className="container">
        <h2>{t.highlights}</h2>
        <div className="grid three">
          <article className="card">Logro 1</article>
          <article className="card">Logro 2</article>
          <article className="card">Logro 3</article>
        </div>
      </div>
    </section>
  )
}

function Projects({ t }: { t: Messages }) {
  return (
    <section className="section">
      <div className="container">
        <h2>{t.projects}</h2>
        <div className="grid two">
          <article className="card">Proyecto A</article>
          <article className="card">Proyecto B</article>
        </div>
      </div>
    </section>
  )
}

function Stack({ t }: { t: Messages }) {
  return (
    <section className="section">
      <div className="container">
        <h2>{t.stack}</h2>
        <div className="chips">
          <span className="chip">React</span>
          <span className="chip">TypeScript</span>
          <span className="chip">Node</span>
        </div>
      </div>
    </section>
  )
}

function Contact({ t }: { t: Messages }) {
  return (
    <section id="contacto" className="section">
      <div className="container">
        <h2>{t.contact}</h2>
        <p>{t.email}</p>
        <div className="links">
          <a href="https://www.linkedin.com/">{t.linkedin}</a>
          <a href="https://github.com/">{t.github}</a>
        </div>
      </div>
    </section>
  )
}

function App() {
  const [lang, setLang] = useState<Lang>('es')
  const t = translations[lang]

  return (
    <>
      <LangSwitcher lang={lang} setLang={setLang} />
      <Hero t={t} />
      <Highlights t={t} />
      <Projects t={t} />
      <Stack t={t} />
      <Contact t={t} />
    </>
  )
}

export default App