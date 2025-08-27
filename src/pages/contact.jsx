import "../index.css";

export default function ContactSection() {
  return (
    <>
      <hr />
      <section className="contact-section">
        <h2>Contact Me</h2>
        <p className="contact-intro">
          I’d love to hear from you! Whether you have a project in mind or
          want to collaborate — feel free to reach out.
        </p>

        <div className="contact-container">
          {/* Contact Info */}
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p>📍 Karachi, Pakistan</p>
            <p>📧 bakhtawarsmit@gmail.com</p>
            <p>📞 +92 311 0356751</p>
          </div>

          {/* Contact Form */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea rows="5" placeholder="Your Message" required></textarea>
            <button type="submit" className="btn primary">Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
}
