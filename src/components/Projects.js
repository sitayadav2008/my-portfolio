// src/components/Projects.js
import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectData = [
    {
      title: 'Patient Management System',
      description:
        'A complete backend microservice system to manage patients using Spring Boot, Kafka, Docker, and AWS deployment. Includes JWT authentication, database integration, and REST APIs.',
      tech: 'Spring Boot, Kafka, Docker, AWS, PostgreSQL, JWT',
      link: 'https://github.com/sitayadav2008/patient-management-microservices',
    },
    {
      title: 'SIM Activation Service',
      description:
        'A microservice created to handle SIM activation using RESTful APIs and Spring Boot. Integrates with actuator services to manage response status and logs.',
      tech: 'Spring Boot, REST APIs, PostgreSQL, Actuator',
      link: 'https://github.com/sitayadav2008/telstra-starter-repo',
    },
    {
      title: 'Energy Billing and Monitoring System',
      description:
        'Backend system that calculates energy usage and bills, integrates with external APIs for meter data, and sends real-time notifications.',
      tech: 'Spring Boot, PostgreSQL, REST APIs, JWT, API Integration',
      link: 'https://github.com/sitayadav2008/hoen-scanner',
    },
    {
      title: 'Job Portal Backend',
      description:
        'A backend system for managing job postings, user profiles, and applications. Implemented secure login and role-based access control.',
      tech: 'Java, Spring Boot, MySQL, JWT, Spring Security',
      link: 'https://github.com/sitayadav2008/career-job-manager',
    },
    {
      title: 'E-Learning Platform Backend',
      description:
        'Backend system for managing courses, enrollments, and student progress. Includes secure login, admin dashboards, and RESTful endpoints for course operations.',
      tech: 'Java, Spring Boot, MySQL, Spring Security, JWT',
      link: 'https://github.com/sitayadav2008/e-learning-backend',
    },
    {
      title: 'Task Manager API',
      description:
        'RESTful API to create, update, delete, and fetch tasks for authenticated users. Includes filtering, status tracking, and JWT-based access control.',
      tech: 'Java, Spring Boot, MongoDB, JWT, Swagger',
      link: 'https://github.com/sitayadav2008/task-manager-api',
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>
      <div className="projects-container">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span><strong>Tech Stack:</strong> {project.tech}</span>
            <br />
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              🔗 View GitHub Repo
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
