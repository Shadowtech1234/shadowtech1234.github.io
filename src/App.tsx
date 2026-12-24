import { useLayoutEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Home } from './pages/Home'
import { Collection, Detail, NotFound } from './pages/Collection'
import { profile } from './content/profile'
import { useTerminalText } from './components/effects/useTerminalText'
import './styles/sections.css'

export default function App() {
  const page = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const navigation = useNavigationType()
  useTerminalText(page, location.pathname)

  useLayoutEffect(() => {
    const heading = document.querySelector('h1')?.textContent
    document.title = location.pathname === '/' ? profile.name : heading + ' · ' + profile.name
    const target = document.getElementById(location.hash.slice(1))
    if (target) {
      const smooth = navigation !== 'POP' && !matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
      target.tabIndex = -1
      target.focus({ preventScroll: true })
    } else if (navigation !== 'POP') {
      window.scrollTo(0, 0)
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [location, navigation])

  return (
    <div id="top" ref={page}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home page={page} />} />
          <Route path="projects" element={<Collection kind="projects" />} />
          <Route path="projects/:slug" element={<Detail />} />
          <Route path="gallery" element={<Collection kind="gallery" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
