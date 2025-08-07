// src/components/Contact.js
import React from 'react';
import './Contact.css';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>
      <p>If you want to connect or collaborate, feel free to reach out!</p>
      <div className="contact-links">
        <a href="mailto:sitayadav200899@gmail.com" target="_blank" rel="noopener noreferrer">
          <FaEnvelope /> sitayadav200899@gmail.com
        </a>
        <a href="https://www.linkedin.com/in/sitayadav" target="_blank" rel="noopener noreferrer">
          <FaLinkedin /> LinkedIn
        </a>
        <a href="https://github.com/sitayadav" target="_blank" rel="noopener noreferrer">
          <FaGithub /> GitHub
        </a>
      </div>
    </section>
  );
};

export default Contact;
