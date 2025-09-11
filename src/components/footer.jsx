import "../index.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-socials">
          <a href="https://github.com/Bakhtawar754" target="_blank">Github</a>
         <a href="https://www.linkedin.com/in/bakhtawar-690590383/" target="_blank">LinkedIn</a>
         <a href="mailto:bakhtawa.r.6741@gmail.com" target="_blank">Email</a>

        </div>
      </div>

      <p className="footer-bottom">
        © {new Date().getFullYear()} MyPortfolio. All Rights Reserved.
      </p>
    </footer>
  );
}
