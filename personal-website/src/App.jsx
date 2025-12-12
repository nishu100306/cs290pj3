import Header from './components/Header';
import Hero from './components/Hero';
import Resume from './components/Resume';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

// Nishant & Amruta Project 3 CS 290

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Resume />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
