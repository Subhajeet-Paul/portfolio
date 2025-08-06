import React, { useState } from "react";
import { Link } from "react-router-dom";
import portfolio from "../src/assets/portfolio.png";
const Nav = () => {
  const [menuActive, setMenuActive] = useState(false);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const closeMenu = () => {
    setMenuActive(false);
  };

  return (
    <nav className="navbar">
      <header className="header">
        <Link to="/" className="logo">
          <img src={portfolio} alt="portfolio" />
        </Link>
      </header>
      <div className="mobile-menu-btn" onClick={toggleMenu}>
        <i className={`bx ${menuActive ? 'bx-x' : 'bx-menu'}`}></i>
      </div>
      <div className={`linktag ${menuActive ? 'active' : ''}`}>
        <Link to="/" style={{ "--i": 1 }} onClick={closeMenu}>
          Home
        </Link>
        <Link to="/about" style={{ "--i": 2 }} onClick={closeMenu}>
          About
        </Link>
        <Link to="/skills" style={{ "--i": 3 }} onClick={closeMenu}>
          Skills
        </Link>
        <Link to="/projects" style={{ "--i": 4 }} onClick={closeMenu}>
          Projects
        </Link>
        <Link to="/certificates" style={{ "--i": 4 }} onClick={closeMenu}>
          Certificates
        </Link>
        <Link to="/contact" style={{ "--i": 5 }} onClick={closeMenu}>
          Contact me
        </Link>
      </div>
    </nav>
  );
};

export default Nav;
