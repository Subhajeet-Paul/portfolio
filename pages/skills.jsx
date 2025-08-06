import React from 'react'
import Navbar from "./nav.jsx"
import About from "./about.jsx"
import Home from "./home.jsx"

const skillData = [
  {
    title: "Full Stack Web Development",
    icon: "bx-code-alt",
    description: "Building responsive and robust web applications using frontend and backend technologies."
  },
  {
    title: "Android App Development",
    icon: "bx-mobile-alt",
    description: "Developing native Android applications with intuitive UI and efficient performance."
  },
  {
    title: "Bug Hunting",
    icon: "bx-search-alt",
    description: "Identifying vulnerabilities and security flaws in applications through ethical hacking."
  },
  // {
  //   title: "Flutter App Development",
  //   icon: "bxl-flutter",
  //   description: "Creating cross-platform mobile applications using Google's Flutter SDK."
  // }
];

const languages = [
  {
    title: "C",
    icon: "bx-cube",
    description: "Low-level programming and system development."
  },
  {
    title: "C++",
    icon: "bx-cube-alt",
    description: "Object-oriented programming and performance-critical applications."
  },
  {
    title: "Java",
    icon: "bxl-java",
    description: "Cross-platform backend and Android development."
  },
  {
    title: "Python",
    icon: "bxl-python",
    description: "Scripting, automation, and AI/ML development."
  },
  {
    title: "JavaScript",
    icon: "bxl-javascript",
    description: "Dynamic frontend interactivity and backend scripting."
  },
  {
    title: "MySQL",
    icon: "bx-data",
    description: "Relational database design and query optimization."
  },
  {
    title: "R",
    icon: "bx-bar-chart-square",
    description: "Statistical computing and data visualization."
  },
  {
  title: "PHP",
  icon: "bx-code-curly",
  description: "Server-side scripting for dynamic web development."
}
];
const skills = () => {
  return (
     <div className="showcase-container">
        <Navbar/>
      <h1 className="section-title">My Skills</h1>
      <div className="card-grid">
        {skillData.map((skill, index) => (
          <div className="card" key={index}>
            <i className={`bx ${skill.icon} card-icon`}></i>
            <h2>{skill.title}</h2>
            <p>{skill.description}</p>
          </div>
        ))}
      </div>

      <h1 className="section-title">Programming Languages</h1>
      <div className="card-grid">
        {languages.map((lang, index) => (
          <div className="card" key={index}>
            <i className={`bx ${lang.icon} card-icon`}></i>
            <h2>{lang.title}</h2>
            <p>{lang.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default skills
