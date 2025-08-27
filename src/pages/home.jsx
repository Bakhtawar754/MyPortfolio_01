import "../index.css";
import { FaReact, FaJsSquare, FaHtml5, FaCss3Alt, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiCanva } from "react-icons/si";

export default function Home() {
  const skills = [
    { name: "React.js", icon: <FaReact />, progress: 85, className: "react" },
    { name: "JavaScript", icon: <FaJsSquare />, progress: 80, className: "js" },
    { name: "HTML", icon: <FaHtml5 />, progress: 90, className: "html" },
    { name: "CSS", icon: <FaCss3Alt />, progress: 88, className: "css" },
    { name: "Next.js", icon: <SiNextdotjs />, progress: 75, className: "next" },
    { name: "Canva", icon: <SiCanva />, progress: 75, className: "canva" },
    { name: "Node.js", icon: <FaNodeJs />, progress: 75, className: "node" },
    { name: "Other Libraries", progress: 80, className: "other" },
  ];

  return (
    <div className="home-page">
      {/*  Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Hi, I’m <span className="highlight">Bakhtawar_</span>
          </h1>
          <h2>
            A Passionate <span className="role">Web Developer</span>
          </h2>
          <p>
            I build modern, responsive, and user-friendly websites that leave a lasting impact.
          </p>
          <div className="hero-buttons">
            <a href="/portfolio" className="btn primary">🚀 View My Work</a>
            <a href="/contact" className="btn secondary">🤝 Hire Me</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="photo-ring">
            <img src="/image.png" alt="Profile" />
          </div>
        </div>
      </section>

      {/* 📖 About Preview */}
     <section className="about-preview">
  <div className="photo-about">
      <img src="/profileImg.jpg" alt="Profile" />
  </div>
  <div className="about-card">
    <div className="about-text">
      <h2>I’m... ?</h2>
      <p>
        I’m <span className="highlight">Bakhtawar_</span>, a passionate <strong>Web Developer</strong> who turns ideas into stunning, user-friendly websites. 
        Skilled in <strong>React, JavaScript, and creative Canva designs</strong>, I specialize in building <em>modern, responsive, and visually captivating digital experiences</em> that leave a lasting impression.
      </p>
      <a href="/about" className="btn primary">Discover My Journey</a>
    </div>
  </div>
</section>
<hr />
    <section className="skills-preview">
      <h2>My Skills</h2>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <div className="skill-header">
              <span className="skill-icon">{skill.icon}</span>
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percent">{skill.progress}%</span>
            </div>
            <div className="progress-bar">
              <div
                className={`progress-fill ${skill.className}`}
                style={{ '--progress': `${skill.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
 
      {/* 🖼 Portfolio Preview - Hover Overlay */}
       <hr />
      <section className="project-preview">
        <h2>Featured Work</h2>
        <div className="projects-grid">
          <div className="project-card">
            <img src="/project1.png" alt="Project 1" />
            <div className="project-info">
              <h3>E-commerce Website</h3>
              <p>Responsive e-commerce site built with React.</p>
            </div>
          </div>
          <div className="project-card">
            <img src="/project2.png" alt="Project 2" />
            <div className="project-info">
              <h3>Porfolio Website</h3>
              <p>Portfolio website with dark theme.</p>
            </div>
          </div>
          <div className="project-card">
            <img src="/project3.png" alt="Project 3" />
            <div className="project-info">
              <h3>Porfolio Generator Web</h3>
              <p>Professional Portfolio genrator.</p>
            </div>
          </div>
        </div>
        <a href="/project" className="btn primary">See All Projects</a>
      </section>

      {/* 📬 Contact Preview */}
      <section className="contact-preview">
        <h2>Let’s Work Together!</h2>
        <p>
          Interested in collaborating or hiring me for your next project?
          Let’s create something amazing together.
        </p>
        <a href="/contact" className="btn primary">Contact Me</a>
      </section>
    </div>
  );
}
