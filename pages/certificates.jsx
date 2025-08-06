import React from 'react'
import Navbar from "./nav.jsx"

const certificate = [
  {
    name: "Programming in java",
    link: "https://drive.google.com/drive/folders/1fo80IhbG1l0itK2cK36vJn5y80o4-RSl?usp=sharing",
  },
  {
    name: "Programming in Python",
    link: "https://drive.google.com/drive/folders/1fo80IhbG1l0itK2cK36vJn5y80o4-RSl?usp=sharing",
  },
  {
    name: "Cyber Security",
    link: "https://drive.google.com/drive/folders/1fo80IhbG1l0itK2cK36vJn5y80o4-RSl?usp=sharing",
  },
  {
    name: "Android Development",
    link: "https://drive.google.com/drive/folders/1fo80IhbG1l0itK2cK36vJn5y80o4-RSl?usp=sharing",
  },
  {
    name: "Digital System Design",
    link: "https://drive.google.com/drive/folders/1fo80IhbG1l0itK2cK36vJn5y80o4-RSl?usp=sharing",
  },
];
const certificates = () => {
  return (
    <div className="certificates">
      <Navbar />
      <h1>Certificates</h1>
      {certificate.map((item, index) => {
        return (
          <div className="certificate" key={index}>
            <h3>{item.name}</h3>
            <a href={item.link} target="_blank" rel="noreferrer">
              View Certificate
            </a>
          </div>
        );
      })}
    </div>
  );
}

export default certificates
