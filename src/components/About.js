// src/components/About.js
import React from 'react';
import './About.css';
import profileImage from './sita.jpg';


 // Move image to src/assets if not in public

const About = () => {
   return (
    <section className="about" id="about">
      <div className="about-left">
        <img src={profileImage} alt="Sita Yadav" />
      </div>

      <div className="about-right">
        <h2>About Me</h2>
        <p>
          Hi, I’m <strong>Sita Yadav</strong>, a passionate Full Stack Developer with 2+ years of experience in Java Spring Boot and React.js.  
          I love building modern, scalable web applications and solving real-world problems through clean code and intuitive UI.
        </p>
        <p>
          🔧 <strong>Skills:</strong> Java, Spring Boot, React.js, Node.js, MongoDB, REST APIs, Git, Firebase
        </p>
        <p>
          💡 I believe in continuous learning and love working on challenging problems with great teams.
        </p>
      </div>
    </section>
  );
};

export default About;
