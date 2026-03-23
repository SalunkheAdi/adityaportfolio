import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-content">
                    <h3 className="text-gradient">Aditya</h3>
                    <p>Turning ideas into responsive and user-friendly web applications.</p>
                </div>
                <div className="footer-links">
                    <h4>Links</h4>
                    <ul>
                        <li><a href="#about">About</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-socials">
                    <h4>Socials</h4>
                    <ul>
                        <li><a href="https://github.com/SalunkheAdi" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                        <li><a href="https://www.linkedin.com/in/aditya-salunkhe-934590298/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                        <li><a href="mailto:adityasalunkhe1vj@gmail.com">Email</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Aditya. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
