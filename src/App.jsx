import { useEffect, useState } from 'react'
import AnimatedBg from './components/AnimatedBg';
import Header from './components/Header';
import Hero from './components/Hero';
import Client from './components/Client';
import Service from './components/Service';
import Work from './components/Work';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'


function App() {
  const [isDardMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDardMode);
  }

  useEffect(() => {
    document.body.className = isDardMode ? "dark-mode font-sans overflow-x-hidden"
      : "light-mode font-sans overflow-x-hidden";
  }, [isDardMode])

  return (
    <div className='font-sans overflow-hidden'>
      <AnimatedBg />
      <Header isDardMode={isDardMode} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Client />
        <Service />
        <Work />
        <Stats />
        <Testimonials />
        <CTA />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App
