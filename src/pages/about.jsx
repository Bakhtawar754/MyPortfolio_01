import "../index.css";

export default function About() {
  return (
    <>
    <hr />
    <div className="about-page">
     

      {/* Bio Section */}
<section className="about-bio">
  <div className="bio-content">
    < div className="about-hero">
        <h1>About Me</h1>
        <p>
          Turning <span className="highlight">Ideas</span> into 
          <span className="highlight"> Digital Experiences</span>.
        </p>
        </div>
    <div className="bio-text">
      <p>
        I’m <strong>Bakhtawar_</strong>, a passionate 
        <span className="highlight"> Web Developer</span> and 
        <span className="highlight"> Creative Designer</span> who loves turning ideas 
        into <em>modern, impactful digital experiences</em>.  
      </p>
      <p>
        Skilled in <strong>React.js, JavaScript, and Canva Design</strong>, 
        I specialize in building <em>responsive, visually engaging websites</em> 
        and professional designs that leave a lasting impression.
      </p>
      <p>
        My work blends <em>design aesthetics</em> with <em>technical functionality</em>, 
        creating solutions that are not only elegant but also seamless for users. 
        From <strong>branding visuals</strong> to <strong>full-stack websites</strong>, 
        I deliver end-to-end digital solutions.
      </p>
    </div>
  </div>
</section>


      {/* Skills Section */}
      <section className="about-skills">
        <h2>My Expertise</h2>
        <div className="skills-grid">
          <div className="skill-box">
            <h3>💻 Web Development</h3>
            <p>Next.js, React.js, JavaScript, Node.js, Responsive UI</p>
          </div>
          <div className="skill-box">
            <h3>🎨 Creative Design</h3>
            <p>Canva, Branding, Social Media Graphics</p>
          </div>
          <div className="skill-box">
            <h3>⚡ Other Skills</h3>
            <p>GitHub, Problem Solving, UI/UX Principles, MongoDb Authentication</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      
      <section className="about-cta">
        <hr />
        <h2>Interested in working together?</h2>
        <p>Let’s build something amazing that reflects both creativity and technology.</p>
        <a href="/contact" className="btn primary">Contact Me</a>
        <hr />
      </section>
     
    </div>
    </>
  );
}
