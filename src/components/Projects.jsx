import React from 'react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "Custom E-commerce Platform",
            description: "A full-stack e-commerce platform with product listing, category filtering, cart functionality and secure user authentication. Increased overall usability by 45%.",
            tags: ["React", "Node.js", "Express", "MongoDB"],
            link: "https://github.com/SalunkheAdi/Custom-E-commerce-Platform-with-MERN-Technology",
            image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "To-Do List with Prioritization",
            description: "Task management app allowing users to create, edit, delete and prioritize tasks. Implements MySQL-based CRUD operations with prioritization logic.",
            tags: ["PHP", "HTML/CSS", "MySQL"],
            link: "https://github.com/SalunkheAdi/To-Do-List-Application-with-Task-Prioritization",
            image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "AI Research Paper Reviewer",
            description: "Developed an AI-based system that processes research papers and generates concise summaries using NLP techniques. Focused on improving academic efficiency.",
            tags: ["Python", "AI/ML", "NLP", "Research"],
            link: "https://github.com/SalunkheAdi/Ai-System-To-Automatically-Review-And-Summarize-Research-Papers",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Collaborative Recipe Book",
            description: "Built a collaborative recipe management application where users can add, edit, and share recipes. Focused on user-friendly design and structured data handling.",
            tags: ["React", "Node.js", "Express", "MongoDB"],
            link: "https://github.com/SalunkheAdi/Collaborative_Recipe_Book",
            image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Virtual Nurse Chatbot",
            description: "Built a virtual nurse chatbot designed to assist elderly users with medication reminders, appointments, and basic health guidance. AI-driven support.",
            tags: ["Python", "AI", "Chatbot", "Healthcare"],
            link: "https://github.com/SalunkheAdi/virtual-nurse-chatbot",
            image: "https://plus.unsplash.com/premium_photo-1661766718556-13c2efac1388?auto=format&fit=crop&q=80&w=800"
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <h2 className="section-title text-gradient" style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2.5rem' }}>Featured Projects</h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card">
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                            </div>
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="tag">{tag}</span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">View Details &rarr;</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
