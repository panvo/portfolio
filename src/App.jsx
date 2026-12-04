import { useTheme } from './lib/theme'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { Background } from './components/Background'
import { CursorGlow } from './components/CursorGlow'
import { SideNav } from './components/SideNav'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { About } from './components/About'
import { Recognition } from './components/Recognition'
import { Skills } from './components/Skills'
import { Flagship } from './components/Flagship'
import { CaseStudy } from './components/CaseStudy'
import { BuildLog } from './components/BuildLog'
import { Rollout } from './components/Rollout'
import { Tour } from './components/Tour'
import { Experience } from './components/Experience'
import { Certifications } from './components/Certifications'
import { Samples } from './components/Samples'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  const { theme, toggle } = useTheme()
  useSmoothScroll()
  return (
    <div className="relative min-h-screen">
      <a href="#main" className="skip-link">Skip to content</a>
      <Background />
      <CursorGlow />
      <Nav theme={theme} toggle={toggle} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <About />
        <Recognition />
        <Flagship />
        <Rollout />
        <CaseStudy />
        <BuildLog />
        <Tour />
        <Experience />
        <Samples />
        <Certifications />
        <Skills />
        <Contact />
      </main>
      <Footer />
      {/* after the content in the DOM, so keyboard users reach the page before the rail */}
      <SideNav />
    </div>
  )
}
