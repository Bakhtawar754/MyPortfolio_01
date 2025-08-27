import "../index.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-socials">
          <a href="https://github.com/Bakhtawar754" target="_blank">Github</a>
          <a href="https://linkedin.com/" target="_blank">Linkdin</a>
          <a href="/contact" target="_blank">Email</a>
        </div>
      </div>

      <p className="footer-bottom">
        © {new Date().getFullYear()} MyPortfolio. All Rights Reserved.
      </p>
    </footer>
  );
}
