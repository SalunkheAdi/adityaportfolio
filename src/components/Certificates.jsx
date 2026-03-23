import React from 'react';
import './Certificates.css';

// Import local certificate images
import certGoogle from '../assets/cert-google.png';
import certIsro from '../assets/cert-isro.png';
import certCpp from '../assets/cert-cpp.png';

const Certificates = () => {
    const certificates = [
        {
            title: "Foundations of Cybersecurity",
            issuer: "Google (via Coursera)",
            date: "Oct 12, 2024",
            link: "https://coursera.org/verify/5OI7N5BBFS8Z",
            image: certGoogle
        },
        {
            title: "C++ Programming: OOPs and DSA",
            issuer: "CSE Pathshala",
            date: "Aug 3, 2025",
            link: "https://drive.google.com/file/d/17jEwA4nLnVH7lMYiNG0l9EsdFkdYtmKx/view?usp=sharing",
            image: certCpp
        },
        {
            title: "Bharatiya Antariksh Hackathon 2025",
            issuer: "ISRO (Powered by H2S)",
            date: "2025",
            link: "https://drive.google.com/file/d/1tLseX_EvEwdQk95h3icfmgDZnQ6SCV9U/view?usp=sharing",
            image: certIsro
        }
    ];

    return (
        <section id="certificates" className="certificates-section">
            <div className="container">
                <h2 className="section-title text-gradient" style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2.5rem' }}>Certifications</h2>
                <div className="certificates-grid">
                    {certificates.map((cert, index) => (
                        <div key={index} className="certificate-card glass">
                            <div className="cert-image">
                                <img src={cert.image} alt={cert.title} />
                            </div>
                            <div className="cert-content">
                                <h3>{cert.title}</h3>
                                <p className="issuer">{cert.issuer}</p>
                                <p className="date">{cert.date}</p>
                                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">View Certificate &rarr;</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certificates;
