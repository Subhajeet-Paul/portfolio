import {lazy, Suspense, useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
const Home = lazy(()=>import("../pages/home"))
const About = lazy(()=>import("../pages/about"))
const Skills = lazy(()=>import("../pages/skills"))
const Projects = lazy(()=>import("../pages/project"))
const Certificates = lazy(()=>import("../pages/certificates"))
const Contact = lazy(()=>import("../pages/contact"))

function App() {
  return (
    <>
      <Router>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact/>} />
            <Route path="/certificates" element={<Certificates/>} />
          </Routes>
        </Suspense>
      </Router>
    </>
  );
}

export default App
