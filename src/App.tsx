import useCursor from './hooks/useCursor'
import StatusBar from './components/StatusBar'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import AwardsSpeaking from './components/AwardsSpeaking'
import Philosophy from './components/Philosophy'
import EducationOrgsCourses from './components/EducationOrgsCourses'
import Contact from './components/Contact'

export default function App() {
  const cursorRef = useCursor()
  return (
    <div className="app">
      <div ref={cursorRef} aria-hidden />
      <StatusBar />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <AwardsSpeaking />
      <Philosophy />
      <EducationOrgsCourses />
      <Contact />
    </div>
  )
}
