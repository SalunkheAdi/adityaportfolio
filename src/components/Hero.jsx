import React from 'react';
import profileImg from '../assets/profile.jpg';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <span className="greeting">Hello, I'm</span>
                    <h1 className="name text-gradient">Aditya Sudhakar Salunkhe</h1>
                    <h2 className="role">CS Student & <br /> Full Stack Developer</h2>
                    <p className="description">
                        I build simple and useful web apps. Learning data structures, algorithms, and
                        solving real-world problems.
                    </p>
                    <div className="hero-buttons">
                        <a href="#projects" className="btn btn-primary">View My Work</a>
                        <a href="https://drive.google.com/file/d/1JFUxn3adhMX_PTTl2FoOaiKLtwbVs6oW/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn btn-outline">View Resume</a>
                        <a href="#contact" className="btn btn-secondary">Contact Me</a>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="img-container">
                        <img src={profileImg} alt="Aditya" className="profile-img" />
                    </div>
                </div>
            </div>
        </section>
    );
};



export default Hero;
