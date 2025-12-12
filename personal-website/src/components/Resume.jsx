import './Resume.css';

function Resume() {
  const experience = [
    {
      title: "Senior Web Developer",
      company: "Tech Company Inc.",
      period: "2018 - Present",
      description: "Lead development of enterprise web applications using React, Node.js, and modern JavaScript frameworks. Mentor junior developers and conduct code reviews."
    },
    {
      title: "Full Stack Developer",
      company: "Digital Solutions Ltd.",
      period: "2012 - 2018",
      description: "Developed and maintained full-stack web applications. Worked with various technologies including PHP, MySQL, JavaScript, and CSS."
    },
    {
      title: "Web Developer",
      company: "Creative Web Agency",
      period: "2005 - 2012",
      description: "Built responsive websites and web applications for clients across various industries. Specialized in front-end development."
    }
  ];

  const education = [
    {
      degree: "Master of Science in Computer Science",
      school: "University Name",
      year: "2005"
    },
    {
      degree: "Bachelor of Science in Software Engineering",
      school: "University Name",
      year: "2003"
    }
  ];

  const skills = [
    { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "PHP", "HTML", "CSS"] },
    { category: "Frameworks", items: ["React", "Vue.js", "Node.js", "Express", "Next.js"] },
    { category: "Tools", items: ["Git", "Docker", "Webpack", "VS Code", "Figma"] },
    { category: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL", "Redis"] }
  ];

  return (
    <section className="resume" id="resume">
      <div className="resume-container">
        <h2 className="section-title">Resume</h2>

        <div className="resume-section">
          <h3 className="resume-heading">Professional Experience</h3>
          <div className="experience-list">
            {experience.map((job, index) => (
              <div key={index} className="experience-item">
                <div className="experience-header">
                  <h4 className="job-title">{job.title}</h4>
                  <span className="job-period">{job.period}</span>
                </div>
                <p className="company-name">{job.company}</p>
                <p className="job-description">{job.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-section">
          <h3 className="resume-heading">Education</h3>
          <div className="education-list">
            {education.map((edu, index) => (
              <div key={index} className="education-item">
                <h4 className="degree">{edu.degree}</h4>
                <p className="school">{edu.school}</p>
                <p className="year">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-section">
          <h3 className="resume-heading">Skills</h3>
          <div className="skills-grid">
            {skills.map((skillSet, index) => (
              <div key={index} className="skill-category">
                <h4 className="skill-category-title">{skillSet.category}</h4>
                <div className="skill-tags">
                  {skillSet.items.map((skill, idx) => (
                    <span key={idx} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-download">
          <button className="btn btn-download">Download PDF Resume</button>
        </div>
      </div>
    </section>
  );
}

export default Resume;
