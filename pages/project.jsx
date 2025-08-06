import React, { useEffect, useState } from 'react';
import Navbar from "./nav.jsx";
import styles from '../styles/projects.module.scss'; // <-- Import CSS Module

const Project = () => {
  const [dsaCount, setDsaCount] = useState(0);

  const githubUsername = "Subhajeet-Paul";
  const dsaRepo = "DSA";

  useEffect(() => {
    const fetchDSACount = async () => {
      try {
        const res = await fetch(`https://api.github.com/repos/${githubUsername}/${dsaRepo}/commits`);
        const data = await res.json();
        setDsaCount(data.length);
      } catch (err) {
        console.error("Failed to fetch DSA count:", err);
      }
    };

    fetchDSACount();
  }, []);

  const projects = [
    {
      title: "Todo-app",
      description: "A simple todo app built with React and Redux.",
      link: "https://github.com/Subhajeet-Paul/todo",
    },
    {
      title: "Netflix UI clone",
      description: "A UI clone of the Netflix home page.",
      link: "https://github.com/Subhajeet-Paul/netflix-UI",
    },
    {
      title: "Weather App",
      description: "A weather app that fetches real-time weather data.",
      link: "https://github.com/Subhajeet-Paul/weather_app",
    },
    {
      title: "Movie Recommendation System",
      description: "A machine learning model trained on 2 datasets.",
      link: "https://github.com/Subhajeet-Paul/movie-recommendation",
    },
    {
      title: "Scan2csv",
      description: "An app to control the whole educational institute.",
      link: "https://github.com/Subhajeet-Paul/scan2csv",
    },
  ];

  return (
    <div className={styles['project-page']}>
      <Navbar />

      <section>
        <h2>My Projects</h2>
        {projects.map((project, index) => (
          <div key={index} className={styles['project-card']}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
          </div>
        ))}
      </section>

      <section className={styles['dsa-section']}>
        <h2>DSA Progress</h2>
        <p>Number of DSA questions solved: <strong>{dsaCount}</strong></p>
        <a
          href={`https://github.com/${githubUsername}/${dsaRepo}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View DSA Repo
        </a>
      </section>
    </div>
  );
};

export default Project;
