// src/components/Navbar.js
import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-scroll';

const Navbar = ({ darkMode, setDarkMode }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const showSidebar = () => setSidebarVisible(true);
  const hideSidebar = () => setSidebarVisible(false);

  return (
    <nav className="navbar">
      <ul className={sidebarVisible ? 'sidebar show' : 'sidebar'}>
        <li onClick={hideSidebar}>
          <a href="close-btn">❌</a>
        </li>
        <li>
            
             <Link to="about" spy={true} smooth={true} offset={-70} duration={500} activeClass="active" onClick={hideSidebar}>
            About
          </Link>

        </li>

        <li>
            <Link to="projects" spy={true} smooth={true} offset={-70} duration={500} activeClass="active" onClick={hideSidebar}>
            Projects
                 </Link>
            
            </li>
        <li>
            <Link to="skills" spy={true} smooth={true} offset={-70} duration={500} activeClass="active" onClick={hideSidebar}>
            Skills
          </Link>
        </li>
        <li>
           <Link to="achievements" spy={true} smooth={true} offset={-70} duration={500} activeClass="active" onClick={hideSidebar}>
            Achievements
          </Link>
        </li>
        <li>
           <Link to="contact" spy={true} smooth={true} offset={-70} duration={500} activeClass="active" onClick={hideSidebar}>
            Contact
          </Link>
        </li>
        {/* Dark mode toggle inside sidebar */}
        {/* <li>
          <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </li> */}
      </ul>

      <ul>
       <li><a className="logo" href="#">Sita Yadav</a></li>

       <li className="hideOnMobile">
  <Link
    to="about"
    spy={true}
    smooth={true}
    offset={-60}
    duration={300}
    activeClass="active"
  >
    About
  </Link>
</li>
<li className="hideOnMobile">
  <Link
    to="projects"
    spy={true}
    smooth={true}
    offset={-60}
    duration={300}
    activeClass="active"
  >
    Projects
  </Link>
</li>
<li className="hideOnMobile">
  <Link
    to="skills"
    spy={true}
    smooth={true}
    offset={-60}
    duration={300}
    activeClass="active"
  >
    Skills
  </Link>
</li>
<li className="hideOnMobile">
  <Link
    to="achievements"
    spy={true}
    smooth={true}
    offset={-60}
    duration={300}
    activeClass="active"
  >
    Achievements
  </Link>
</li>
<li className="hideOnMobile">
  <Link
    to="contact"
    spy={true}
    smooth={true}
    offset={-60}
    duration={300}
    activeClass="active"
  >
    Contact
  </Link>
</li>

        {/* Dark mode toggle in main nav */}
        {/* <li className="hideOnMobile">
          <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </li> */}
        <li className="menu-button" onClick={showSidebar}>
          <a href="#">☰</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
