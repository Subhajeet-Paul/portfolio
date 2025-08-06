import React from "react";
import Navbar from "./nav.jsx";
import profile from "../src/assets/myimg.jpeg";

const About = () => {
  return (
    <div className="about-container">
      {/* <div className="background">
      </div> */}
        <Navbar />
      <div className="left">
        <div className="circle-container">
          <img src={profile} alt="My Pic" />
          <div className="rotating-ring"></div>
        
      </div>
      </div>
      <div className="right">
        <h1>About Me</h1>
        <p>
          I am a full-stack web developer with a passion for creating innovative
          and user-friendly web applications. I have a strong background in
          front-end development, with expertise in <b>React</b>. I am also
          proficient in back-end development using <b>Node.js</b> and{" "}
          <b>Express.js</b>.
          <br />
          <u>I have experience working with databases and tools like:</u>
          <br />
          <ul>
            <li>
              <b>MongoDB</b>
            </li>
            <li>
              <b>Appwrite</b>
            </li>
            <li>
              <b>MySQL</b>
            </li>
          </ul>
          <br />
          <u>I have good knowledge of:</u>
          <br />
          <ul>
            <li>
              <b>Python</b>
            </li>
            <li>
              <b>Django</b>
            </li>
            <li>
              <b>Flask</b>
            </li>
            <li>
              <b>PHP</b>
            </li>
          </ul>
          <br />I have also gained some knowledge in the field of{" "}
          <b>Cybersecurity</b> and have a solid understanding of
          <b>web application security</b>. I can detect threats early and
          address them before they become a problem.
          <br />
          To become a good problem solver, I have practiced a number of{" "}
          <b>Data Structures and Algorithms (DSA)</b> problems.
          <br />I am a self-motivated and hardworking individual who is always
          looking for new opportunities to learn and grow. I am confident that
          my skills and experience make me a valuable asset to any team. Thank
          you for considering me for this position.
        </p>
      </div>
      
    </div>
  );
};

export default About;
