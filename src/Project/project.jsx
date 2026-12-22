import './project.css';

function Projects() {
  // Apne projects ka data yahan add ya edit karein
  const projectList = [
    {
      id: 1,
      title: "Personal Portfolio Website",
      description: "A responsive personal portfolio built to showcase my web development skills and projects.",
      tech: "React, CSS, JavaScript",
      liveLink: "#",
      codeLink: "#"
    },
    {
      id: 2,
      title: "E-Commerce Store",
      description: "An online shopping website with product filtering, cart functionality, and clean UI.",
      tech: "HTML, CSS, JavaScript",
      liveLink: "#",
      codeLink: "#"
    },
    {
      id: 3,
      title: "Task Manager App",
      description: "A simple to-do list web app to add, edit, and track daily tasks easily.",
      tech: "React, Tailwind CSS",
      liveLink: "#",
      codeLink: "#"
    }
  ];

  return (
    <section className="projects-section">
      <h1>My Projects</h1>
      <p className="subtitle">Here are some of the recent websites and apps I have built.</p>

      <div className="projects-grid">
        {projectList.map((project) => (
          <div key={project.id} className="project-card">
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <p className="tech-stack"><strong>Tech:</strong> {project.tech}</p>
            
            <div className="project-links">
              <a href={project.liveLink} target="_blank" rel="noreferrer">Live Demo</a>
              <a href={project.codeLink} target="_blank" rel="noreferrer">GitHub Code</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
