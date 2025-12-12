import './Projects.css';

function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform built with React and Node.js. Includes product catalog, shopping cart, payment integration, and admin dashboard.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://via.placeholder.com/400x300/667eea/ffffff?text=E-Commerce",
      github: "https://github.com/yourusername/ecommerce",
      demo: "https://demo-ecommerce.com"
    },
    {
      title: "Task Management System",
      description: "A collaborative task management application with real-time updates, team collaboration features, and project tracking.",
      technologies: ["React", "Firebase", "Material-UI"],
      image: "https://via.placeholder.com/400x300/764ba2/ffffff?text=Task+Manager",
      github: "https://github.com/yourusername/task-manager",
      demo: "https://demo-taskmanager.com"
    },
    {
      title: "Weather Dashboard",
      description: "An interactive weather dashboard displaying current conditions, forecasts, and historical data with beautiful visualizations.",
      technologies: ["React", "Chart.js", "OpenWeather API"],
      image: "https://via.placeholder.com/400x300/3498db/ffffff?text=Weather+App",
      github: "https://github.com/yourusername/weather-dashboard",
      demo: "https://demo-weather.com"
    },
    {
      title: "Social Media Analytics",
      description: "Analytics dashboard for social media metrics with data visualization, performance tracking, and reporting features.",
      technologies: ["React", "D3.js", "Express", "PostgreSQL"],
      image: "https://via.placeholder.com/400x300/e74c3c/ffffff?text=Analytics",
      github: "https://github.com/yourusername/social-analytics",
      demo: "https://demo-analytics.com"
    },
    {
      title: "Portfolio Website Builder",
      description: "A drag-and-drop website builder that allows users to create professional portfolios without coding knowledge.",
      technologies: ["React", "Redux", "Node.js", "AWS"],
      image: "https://via.placeholder.com/400x300/27ae60/ffffff?text=Website+Builder",
      github: "https://github.com/yourusername/portfolio-builder",
      demo: "https://demo-builder.com"
    },
    {
      title: "Real-time Chat Application",
      description: "A modern chat application with real-time messaging, file sharing, and video call capabilities.",
      technologies: ["React", "Socket.io", "WebRTC", "Redis"],
      image: "https://via.placeholder.com/400x300/f39c12/ffffff?text=Chat+App",
      github: "https://github.com/yourusername/chat-app",
      demo: "https://demo-chat.com"
    }
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <h2 className="section-title">Projects</h2>
        <p className="projects-intro">
          Here are some of my recent non-academic projects showcasing various technologies and skills.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                    <a href={project.demo} className="project-link" target="_blank" rel="noopener noreferrer">
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
