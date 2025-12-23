import { Header } from './components/Header';
import { Hero } from './pages/Hero';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { Skills } from './pages/Skills';
import { Contact } from './pages/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <main className="pt-16">
        <Hero />
        <div id="about">
          <About />
        </div>
        <Projects />
        <div id="skills">
          <Skills />
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
