import React from 'react'
import './App.css'
import Navbar from './components/navbar'
import Intro from './components/Intro'
import Skills from './components/Skills'
import Footer from './components/Footer'
import Contact from './components/Contact'
import Projects from './components/Projects'
import Snowfall from 'react-snowfall';
const App = () => {
  return (
    <>
    <Snowfall color='#c9cfd1ff' />
    <section>
      <Navbar />
      <section id='home'>
        <Intro /><br />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="projects">
        <Projects/>
      </section>
      <section id="contact">
        <Contact />
      </section>
      <Footer />
    </section>
    </>
  )
}

export default App