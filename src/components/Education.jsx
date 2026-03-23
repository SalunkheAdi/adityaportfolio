import React from 'react';
import './Education.css';

const Education = () => {
    return (
        <section id="education" className="education-section">
            <div className="container">
                <h2 className="section-title text-gradient" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '4rem' }}>Education</h2>
                
                <div className="education-card">
                    <ul className="education-list">
                        <li className="education-item">
                            <span className="degree">B.Tech - Computer Science and Engineering</span>
                            <div className="institution-meta">
                                <span>Lovely Professional University</span>
                                <span>2023 – 2027</span>
                            </div>
                            <span className="cgpa">CGPA: 7.20</span>
                        </li>
                        <li className="education-item">
                            <span className="degree">Intermediate</span>
                            <div className="institution-meta">
                                <span>Chh Shivaji Jr College, Maharashtra</span>
                                <span>2022 – 2023</span>
                            </div>
                            <span className="cgpa">Percentage: 66.33%</span>
                        </li>
                        <li className="education-item">
                            <span className="degree">Matriculation</span>
                            <div className="institution-meta">
                                <span>Chh Shivaji High School, Maharashtra</span>
                                <span>2020 – 2021</span>
                            </div>
                            <span className="cgpa">Percentage: 86.00%</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Education;
