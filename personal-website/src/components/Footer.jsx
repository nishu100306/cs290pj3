import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          &copy; {currentYear} Your Name. Built with React and passion for web development.
        </p>
        <div className="footer-links">
          <a href="#about" className="footer-link">About</a>
          <a href="#resume" className="footer-link">Resume</a>
          <a href="#projects" className="footer-link">Projects</a>
          <a href="#contact" className="footer-link">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
