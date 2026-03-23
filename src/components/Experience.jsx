import React from 'react';
import './Experience.css';

const Experience = () => {
    const experiences = [
        {
            role: "AI/ML Intern",
            company: "Infosys",
            duration: "Dec 2025 – Feb 2026",
            description: "Worked on an AI-based system to automatically review and summarize research papers. Applied NLP and machine learning techniques using Python to preprocess text, analyze research content, and generate concise summaries, improving efficiency in academic research analysis.",
            techStack: ["Python", "AI/ML", "NLP", "Research"],
            githubLink: "https://github.com/SalunkheAdi/Ai-System-To-Automatically-Review-And-Summarize-Research-Papers",
            certificateLink: ""
        },
        {
            role: "Data Visualization Associate Intern",
            company: "Excelerate (Virtual)",
            duration: "Jun 2025 – Jul 2025",
            description: "Completed a virtual internship with an 88% performance rating. Analyzed datasets, cleaned data, and created interactive dashboards using Power BI and Excel. Presented insights effectively to support data-driven decision-making and improve analytical understanding.",
            techStack: ["Python", "Excel", "Power BI", "Data Cleaning"],
            githubLink: "https://github.com/SalunkheAdi/excelerate-internship-tasks",
            certificateLink: "https://drive.google.com/file/d/1nRdWuT34-4JQBou7wOYosjo7RTiAl-vh/view?usp=sharing"
        },
        {
            role: "MERN Stack Intern",
            company: "AICTE – Edunet Foundation (in Collab with EY GDS)",
            duration: "Mar 2025 – Apr 2025",
            description: "Completed a 6-week internship focused on full-stack web development using the MERN stack. Built and integrated frontend and backend components, developed REST APIs, and worked with databases to create scalable and responsive web applications.",
            techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript"],
            githubLink: "https://github.com/SalunkheAdi/Custom-E-commerce-Platform-with-MERN-Technology",
            certificateLink: "https://drive.google.com/file/d/1SDjsUK4pdOKRcSdWZ56PD-3f8yxfk8Hz/view?usp=sharing"
        },
        {
            role: "Web Development Intern",
            company: "Eisystems Services",
            duration: "Feb 2025 – Apr 2025",
            description: "Completed an 8-week internship in website development. Worked on building responsive user interfaces using React.js and assisted in backend development with Node.js and MongoDB while following industry best practices for clean and maintainable code.",
            techStack: ["React.js", "Node.js", "JavaScript", "MongoDB"],
            githubLink: "https://github.com/SalunkheAdi/Collaborative_Recipe_Book",
            certificateLink: "https://drive.google.com/file/d/1_IXnFNPiRZ-tbQj-S96Amm4VC2bc8BV-/view?usp=sharing"
        },
        {
            role: "Data Analyst Associate Intern",
            company: "Excelerate (Saint Louis University)",
            duration: "Feb 2025 – Apr 2025",
            description: "Worked on data analysis tasks using Python and SQL. Analyzed real-world datasets, extracted actionable insights, and created visual reports to communicate findings effectively, strengthening analytical thinking and problem-solving skills.",
            techStack: ["Data Analysis", "Python", "SQL"],
            githubLink: "https://github.com/SalunkheAdi/-Excelerate_internship_task",
            certificateLink: "https://drive.google.com/file/d/1SuTGfqD-azor2DPkT2YBhutkArirO4QP/view?usp=sharing"
        }
    ];

    return (
        <section id="experience" className="experience">
            <div className="container">
                <h2 className="section-title text-gradient" style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2.5rem' }}>Internships</h2>

                <div className="experience-grid">
                    {experiences.map((exp, index) => (
                        <div key={index} className="experience-card">
                            <div className="experience-content">
                                <div className="exp-header">
                                    <h3 className="exp-role">{exp.role}</h3>
                                    <span className="exp-duration">{exp.duration}</span>
                                </div>
                                <h4 className="exp-company">{exp.company}</h4>
                                <p className="exp-description">{exp.description}</p>

                                <div className="exp-tech-stack">
                                    {exp.techStack.map((tech, i) => (
                                        <span key={i} className="tech-tag">{tech}</span>
                                    ))}
                                </div>

                                <div className="exp-links">
                                    {exp.githubLink && (
                                        <a href={exp.githubLink} target="_blank" rel="noopener noreferrer" className="exp-btn btn-filled">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                                            Project
                                        </a>
                                    )}
                                    {exp.certificateLink && (
                                        <a href={exp.certificateLink} target="_blank" rel="noopener noreferrer" className="exp-btn btn-outline">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                            Certificate
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
