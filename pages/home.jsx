import React from 'react'
import profile from "../src/assets/myimg.jpeg"
import { useState, useEffect } from "react";
import {Link} from "react-router-dom";
import Navbar from "./nav.jsx"
import About from "./about.jsx"
import Skills from "./skills.jsx"



const Home = () => {
  const [textValue, setTextValue] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const words = ["Student", "Fast learner", "Hard working person"];
  const typeSpeed = 100;
  const backSpeed = 100;
  const backDelay = 1000;

  const redirectToFacebook = () => {
  window.location.href = "https://facebook.comhttps://www.facebook.com/profile.php?id=61550977764204&sk=friends";
};
  const redirectToGithub = () => {
  window.location.href = "https://facebook.com";
};
  const redirectTolinkedin= () => {
  window.location.href = "https://facebook.com";
};


  useEffect(() => {
    const handleTyping = () => {
      const currentWord = words[wordIndex];
      let updatedText = isDeleting
        ? currentWord.substring(0, charIndex - 1)
        : currentWord.substring(0, charIndex + 1);

      setTextValue(updatedText);

      if (!isDeleting && updatedText === currentWord) {
        setTimeout(() => setIsDeleting(true), backDelay);
      } else if (isDeleting && updatedText === "") {
        setIsDeleting(false);
        setWordIndex((prevIndex) => (prevIndex + 1) % words.length);
      }

      setCharIndex((prevCharIndex) =>
        isDeleting ? prevCharIndex - 1 : prevCharIndex + 1
      );
    };

    const typingDelay = isDeleting ? backSpeed : typeSpeed;
    const timeout = setTimeout(handleTyping, typingDelay);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex]);
  return (
    <div className="body-content">
      <Navbar />
      <section className="home">
        <div className="home-content">
          <h3>Hello, It's</h3>
          <h2>Subhajeet Paul</h2>
          {/* <h1><span className="name"></span></h1> */}
          <h3>
            And I'm a <span className="text">{textValue}</span>
          </h3>
          <p>
            Student of Information Technology at Gurunanak Institite Of
            Technology
          </p>
          <br />
          <div className="communicate">
            <Link
              to="https://facebook.comhttps://www.facebook.com/profile.php?id=61550977764204&sk=friends"
              style={{ "--i": 6 }}
            >
              <i className="bx bxl-facebook-circle"></i>
            </Link>
            <Link to="https://github.com/Subhajeet-Paul" style={{ "--i": 7 }}>
              <i className="bx bxl-github"></i>
            </Link>
            <Link to="/" style={{ "--i": 8 }}>
              <i className="bx bxl-telegram"></i>
            </Link>
            <Link
              to="https://www.linkedin.com/in/subhajeet-paul-7038b9309/"
              style={{ "--i": 9 }}
            >
              <i className="bx bxl-linkedin"></i>
            </Link>
          </div>
          <div className="button-container">
            <Link to="/about" className="btn-box">
              More about me
            </Link>
            <a href="https://drive.google.com/drive/folders/1qqovtyDjJes2j300CrAp6fwQ4cYLJ74j?usp=sharing" 
               className="resume-btn" 
               target="_blank" 
               rel="noopener noreferrer">
              <i className="bx bx-file"></i> My Resume
            </a>
          </div>
        </div>
        <div className="circle-container">
          <img src={profile} alt="My Pic" />
          <div className="rotating-ring"></div>
        </div>
      </section>
      
    </div>
  );
}

export default Home
