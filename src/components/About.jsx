import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <h2 className="section-title text-gradient" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '4rem' }}>About Me</h2>

                <div className="about-grid-layout">
                    {/* Left Sidebar */}
                    <div className="about-sidebar">
                        <div className="info-card glass">
                            <h3>Quick Facts</h3>
                            <div className="fact-item">
                                <span className="icon">📍</span>
                                <div>
                                    <p className="fact-label">Location</p>
                                    <p className="fact-value">Maharashtra, India</p>
                                </div>
                            </div>
                            <div className="fact-item">
                                <span className="icon">🎓</span>
                                <div>
                                    <p className="fact-label">Education</p>
                                    <p className="fact-value">Pursuing B.Tech in CSE</p>
                                </div>
                            </div>
                            <div className="fact-item">
                                <span className="icon">💼</span>
                                <div>
                                    <p className="fact-label">Experience</p>
                                    <p className="fact-value">Internships in MERN, AI/ML</p>
                                </div>
                            </div>
                        </div>

                        <div className="info-card glass mt-6">
                            <h3>When I'm Not Coding</h3>
                            <ul className="interests-list">
                                <li><span className="icon">💻</span> Exploring New Apps</li>
                                <li><span className="icon">📚</span> Reading</li>
                                <li><span className="icon">🎵</span> Music</li>
                                <li><span className="icon">✈️</span> Traveling</li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Main Content */}
                    <div className="about-main">
                        <div className="content-card glass">
                            <h3 className="text-gradient">My Journey</h3>
                            <p>
                                Hello! I'm Aditya, a passionate full-stack developer focused on building simple 
                                and effective digital solutions. I enjoy turning real-world problems into 
                                clean and functional applications.
                            </p>
                            <p>
                                My journey began with curiosity and has grown into a strong interest in 
                                full-stack development. I work with the MERN stack—React, Node.js, Express, 
                                and MongoDB—to build responsive and user-friendly web applications.
                            </p>
                            <p>
                                I have developed projects like an AI-based Virtual Nurse and an E-commerce 
                                platform, where I applied my skills to practical use cases and improved my 
                                ability to design and build real-world applications.
                            </p>

                            <h3 className="text-gradient mt-6">My Approach</h3>
                            <p>
                                I believe in creating technology that is simple, reliable, and easy to use. 
                                I focus on writing clean and structured code that is easy to maintain and improve.
                            </p>
                            <p>
                                I value teamwork, continuous learning, and practical problem-solving. I am 
                                also improving my skills in Data Structures and Algorithms to strengthen 
                                my logic and coding ability.
                            </p>
                            <p>
                                My goal is to build applications that work smoothly and provide a better 
                                experience for users.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
