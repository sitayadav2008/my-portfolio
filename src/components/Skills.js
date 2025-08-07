// src/components/Skills.js
import React from 'react';
import './Skills.css';

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>
      <div className="skills-container">
        <div className="skill-category">
          <h3>Languages</h3>
          <p>Java, JavaScript, C++, SQL</p>
        </div>

        <div className="skill-category">
          <h3>Frontend</h3>
          <p>HTML, CSS, React.js, Angular, Bootstrap, Tailwind CSS</p>
        </div>

        <div className="skill-category">
          <h3>Backend & Frameworks</h3>
          <p>Spring Boot, Node.js, Express.js, Laravel, PHP</p>
        </div>

        <div className="skill-category">
          <h3>Databases</h3>
          <p>MySQL, PostgreSQL, MongoDB, Firebase</p>
        </div>

        <div className="skill-category">
          <h3>DevOps & Tools</h3>
          <p>Git, Docker, Postman, Swagger, Eclipse, VS Code</p>
        </div>

        <div className="skill-category">
          <h3>Cloud & Other</h3>
          <p>AWS (EC2, S3), Kafka, JWT, REST APIs, CI/CD</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
