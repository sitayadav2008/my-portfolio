import React, { useRef } from 'react';
import './Achievements.css';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import gs from './logos/gs.png';
import aws from './logos/aws.png';
import accenture from './logos/accenture.png';
import lyft from './logos/lyft.png';
import tata from './logos/tata.png';

const achievementsData = [
    {
  title: "Accenture North America Coding: Development & Advanced Engineering Job Simulation",
  organization: "Accenture",
  date: "August 2023",
  desc: [
    "Supported a client with a small development team overwhelmed by codebase growth.",
    "Wrote a Java class to perform search on an interactive website using Spring Boot framework.",
    "Set up automated builds using Jenkins to validate code changes on every push.",
    "Prepared sprint plans and user stories in an Agile planning session."
  ],
  skills: [
    "Java", "Spring Boot", "Jenkins", "Agile Methodology", "Object Oriented Programming",
    "Code Refactoring", "DevOps", "Software Development Lifecycle (SDLC)",
    "Continuous Integration"
  ]
},
{
  title: "Walmart USA Advanced Software Engineering Virtual Experience Program",
  organization: "Walmart",
  date: "August 2023",
  desc: [
    "Completed the Advanced Software Engineering job simulation with real-world technical projects.",
    "Developed a novel heap data structure in Java for the shipping department.",
    "Designed a UML class diagram for a data processor with multiple operating modes.",
    "Created a relational database design for the pet department using an ER diagram."
  ],
  skills: [
    "Java", "Data Structures", "UML", "SQL", "Python",
    "Relational Database Design", "Software Architecture", "Optimization", "Data Munging"
  ]
},
{
  title: "Skyscanner Software Engineering Virtual Experience Program",
  organization: "Skyscanner",
  date: "April 2025",
  desc: [
    "Completed a job simulation involving the development of both web and Android applications.",
    "Created a Dropwizard microservice to assist users in finding car rentals and hotels.",
    "Developed an Android app to display user flight itineraries using Backpack UI.",
    "Worked collaboratively using tools like Jira and Figma for software design and planning."
  ],
  skills: [
    "Android Development", "Backpack", "Dropwizard", "Java", "JavaScript",
    "Kotlin", "React", "Figma", "Jira", "Microservices", "Collaboration"
  ]
},
    {
    title: "J.P. Morgan Software Engineering Virtual Experience",
    organization: "Forage",
    date: "April 2024",
    desc: [
      "Set up a local dev environment with necessary tools and dependencies.",
      "Fixed broken files in a repository to make the web app run correctly.",
      "Used JPMorgan Chase’s Perspective library to generate a live graph displaying financial data."
    ],
    skills: [
      "Basic Programming", "Git", "Python", "React", "Typescript", 
      "Web Applications", "Financial Data", "Technical Communication",
      "Contributing to Open Source"
    ]
  },
   {
    title: "Citi ICG Technology Software Development Job Simulation",
    organization: "Forage",
    date: "April 2024",
    desc: [
      "Improved Citi's loan management system and stock market risk reporting.",
      "Created UML state diagram for the loan management process.",
      "Explored ML solutions for credit risk assessment and built a visualization tool in Java."
    ],
    skills: [
      "Java", "Back End Development", "Front End Development",
      "Data Visualization", "System Design", 
      "Risk Assessment", "APIs"
    ]
  },

  {
    title: "Skyscanner Front-End Software Engineering Job Simulation",
    organization: "Forage",
    date: "April 2024",
    desc: [
      "Used Skyscanner’s open-source Backpack React library to build and customize a travel date selector.",
      "Ran automated tests and customized UI components.",
      "Validated interest in front-end engineering by understanding real-world impact on millions of users."
    ],
    skills: [
      "JavaScript", "React", "Backpack", "Front End Development", 
      "Automated Testing", "Open Source Contribution"
    ]
  },

    
  {
    title: 'Goldman Sachs Virtual Program',
    desc: 'Cracked passwords using Hashcat, improved security policies, and wrote a detailed strategy memo.',
    skills: ['Cryptography', 'Password Cracking', 'Security Policies'],
    img: gs,
  },
  {
    title: 'AWS Solutions Architecture',
    desc: 'Designed scalable AWS Beanstalk architecture, communicated cost and design to client.',
    skills: ['AWS Beanstalk', 'Architecture Diagram', 'AWS Pricing', 'Technical Communication'],
    img: aws,
  },
  {
    title: 'Accenture Nordics Developer',
    desc: 'Learned cloud and security concepts, and practiced debugging, unit testing, and requirement engineering.',
    skills: ['Cloud', 'Security', 'Requirement Analysis', 'Python', 'Testing'],
    img: accenture,
  },
  {
    title: 'Lyft Back-End Engineering',
    desc: 'Refactored legacy code using UML, added new features and unit tests with TDD approach.',
    skills: ['Python', 'UML', 'TDD', 'Refactoring', 'Unit Testing'],
    img: lyft,
  },
  {
    title: 'Tata Cybersecurity Analyst',
    desc: 'Created IAM strategy and documentation, aligned security with business processes.',
    skills: ['IAM Design', 'Cybersecurity', 'Documentation', 'Communication'],
    img: tata,
  },
];

const Achievements = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 400;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <div className="achievements-section" id="achievements">
  <h2>🏆 My Proud Achievements</h2>

  <div className="scroll-wrapper">
    <button className="scroll-button left" onClick={() => scroll('left')}>
      <FaChevronLeft />
    </button>

    <div className="achievements-container" ref={scrollRef}>
      {achievementsData.map((item, index) => (
        <div key={index} className="achievement-card">
         
        <h3 style={{
  fontSize: '20px',
  fontWeight: '600',
  color: '#1a237e', // Deep royal blue – smart, premium, confident
  marginBottom: '8px',
  fontFamily: 'Segoe UI, Roboto, sans-serif',
  letterSpacing: '0.4px',
  lineHeight: '1.4',
  textTransform: 'capitalize'
}}>
  {item.title}
</h3>



          {/* <h4>{item.organization}</h4> */}
          <p>{item.desc}</p>
          <div className="skills">
            {item.skills.map((skill, i) => (
              <span key={i} className="skill">{skill}</span>
            ))}
          </div>
        </div>
      ))}
    </div>

    <button className="scroll-button right" onClick={() => scroll('right')}>
      <FaChevronRight />
    </button>
  </div>
</div>

  );
};

export default Achievements;
