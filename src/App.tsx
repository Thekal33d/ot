import useCursor from "./hooks/useCursor";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Philosophy from "./components/Philosophy";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import AwardsSpeaking from "./components/AwardsSpeaking";
import EducationOrgsCourses from "./components/EducationOrgsCourses";
import Videos from "./components/Videos";

export default function App() {
    const cursorRef = useCursor();
    return (
        <div className="min-h-full bg-deep-forest text-paper">
            <a
                href="#projects"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 rounded-brutal bg-coin-yellow text-ink px-3 py-2 shadow-soft"
            >
                Skip to projects
            </a>
            <div ref={cursorRef} className="ot-cursor" aria-hidden />
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
      <Videos />
            <AwardsSpeaking />
            <EducationOrgsCourses />
            <Philosophy />
            <Contact />
        </div>
    );
}
