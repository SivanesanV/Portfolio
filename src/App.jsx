import React from 'react'
import './App.css'
import Navabar from './Navbar/Navabar.jsx'
import Content from './Content/Content.jsx'
import About from './About/About.jsx'
import Services from './Services/Services.jsx'
import Skills from './Skills/Skills.jsx'
import Project from './Project/Project.jsx'
import Contact from './Contact/Contact.jsx'
import Footer from './Footer/Footer.jsx'


const App = () => {
  return (
    <div>
      <Navabar />
      <Content />
      <About />
      <Services />
      <Skills />
      <Project />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
