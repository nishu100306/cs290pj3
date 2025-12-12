import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Hello, I'm <span className="highlight">Your Name</span></h1>
          <h2 className="hero-subtitle">Professional Web Developer</h2>
          <p className="hero-description">
            With 20 years of experience in web development, I specialize in creating
            modern, responsive, and user-friendly applications using the latest technologies.
          </p>
          <div className="hero-cta">
            <a href="#resume" className="btn btn-primary">View Resume</a>
            <a href="#projects" className="btn btn-secondary">See Projects</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
