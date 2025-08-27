import "../index.css";

export default function ProjectsSection() {
  return (
    <>
      <hr />
    <section className="projects-section">
    
      <h2 className="projects-title">My Projects</h2>
      <p className="projects-intro">
        Here are some of my recent works that showcase my skills in
        <strong> Web Development</strong> and <strong>Design</strong>.
      </p>

      <div className="projects-grid">
        {/* Project 1 */}
        <div className="project-card">
          <img src="/project1.png" alt="Project 1" />
          <div className="project-info">
            <h3>E-commerce Website</h3>
            <p>
              A full-stack online store built with React, Node.js, and MongoDB.
              Features authentication, shopping cart & checkout system.
            </p>
            <a href="#" className="btn secondary">View Project</a>
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <img src="/project2.png" alt="Project 2" />
          <div className="project-info">
            <h3>Portfolio Website</h3>
            <p>
              A modern responsive portfolio website crafted with React & CSS.
              Designed with smooth animations and elegant layout.
            </p>
            <a href="#" className="btn secondary">View Project</a>
          </div>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <img src="/project3.png" alt="Project 3" />
          <div className="project-info">
            <h3>Portfolio Creater</h3>
            <p>
          “A dynamic portfolio generator web app that converts user
           information into a personalized portfolio website, built with 
           a modern full-stack approach.”
            </p>
            <a href="https://todo-frontend-g5vy3doal-bakhtawars-projects-bf60c188.vercel.app/" className="btn secondary">View Project</a>
          </div>
        </div>

        {/* Project 4 */}
        <div className="project-card">
          <img src="/project4.png" alt="Project 4" />
          <div className="project-info">
            <h3>Role Base Authentication</h3>
            <p>
             A secure web application implementing Role-Based Authentication (RBAC), 
      with separate dashboards and access controls for users and admins, 
      built using React, Express, and MongoDB.
            </p>
            <a href="http://localhost:5175/" className="btn secondary">View Project</a>
          </div>
        </div>

        {/* Project 5 */}
        <div className="project-card">
          <img src="/project5.png"  alt="Project 5" />
          <div className="project-info">
            <h3>FireBase Website </h3>
            <p>
           A responsive education website built with frontend technologies and 
      integrated with Firebase for authentication and data storage.
            </p>
            <a href="https://bakhtawar754.github.io/Firebase-Website-.........../" className="btn secondary">View Project</a>
          </div>
        </div>

        {/* Project 6 */}
        <div className="project-card">
          <img src="/project6.png"  alt="Project 6" />
          <div className="project-info">
            <h3>Canva Design</h3>
            <p>
              A detailed business plan designed for my clothing brand "Palessi".  
      This front page was created in Canva, showcasing branding and presentation skills.
            </p>
            <a href="/project6.png" className="btn secondary">View Project</a>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}


