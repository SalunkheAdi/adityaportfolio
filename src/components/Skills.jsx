import React from 'react';
import './Skills.css';

const Skills = () => {
    const skills = [
        { name: "C++", level: 90, category: "Languages" },
        // { name: "Java", level: 80, category: "Languages" },
        { name: "PHP", level: 75, category: "Languages" },
        { name: "SQL / MySQL", level: 85, category: "Languages" },
        { name: "React.js", level: 85, category: "Frameworks" },
        { name: "Node.js / Express.js", level: 80, category: "Frameworks" },
        { name: "HTML & CSS", level: 95, category: "Frameworks" },
        { name: "MongoDB", level: 80, category: "Database" },
        { name: "Git & GitHub", level: 90, category: "Tools" },
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title text-gradient" style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2.5rem' }}>Technical Skills</h2>
                <div className="skills-grid">
                    {skills.map((skill, index) => (
                        <div key={index} className="skill-card">
                            <div className="skill-info">
                                <h3>{skill.name}</h3>
                                <span className="skill-category">{skill.category}</span>
                            </div>
                            <div className="progress-bar-bg">
                                <div
                                    className="progress-bar-fill"
                                    style={{ width: `${skill.level}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
