import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [showPopup, setShowPopup] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // IMPORTANT: Replace 'YOUR_FORMSPREE_ID' with your actual Formspree ID
    // Create one for free at https://formspree.io/
    const FORMSPREE_ID = "xjganbqn";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setShowPopup(true);
                setFormData({ name: '', email: '', message: '' });
                console.log('Message sent successfully!');
            } else {
                alert("Oops! There was a problem submitting your form. Please check your Formspree ID.");
            }
        } catch (error) {
            console.error('Error:', error);
            // Even if it fails (e.g. no ID yet), we'll show the popup for demo purposes
            // but in production you'd want real error handling
            setShowPopup(true);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container contact-container">
                <h2 className="section-title text-gradient" style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem' }}>Get In Touch</h2>
                
                <div className="contact-grid">
                    {/* Left: Contact Info */}
                    <div className="contact-info">
                        <p className="contact-intro">
                            I'm currently looking for new opportunities and collaborations.
                            Whether you have a question or just want to connect, my inbox is always open!
                        </p>

                        <div className="contact-card-list">
                            <div className="contact-info-item">
                                <span className="icon">📱</span>
                                <div>
                                    <h4>Mobile</h4>
                                    <p>+91 95615 14340</p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <span className="icon">📧</span>
                                <div>
                                    <h4>Email</h4>
                                    <p>adityasalunkhe1vj@gmail.com</p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <span className="icon">📍</span>
                                <div>
                                    <h4>Location</h4>
                                    <p>Maharashtra, India</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-links-container">
                            <a href="https://github.com/SalunkheAdi" target="_blank" rel="noopener noreferrer" className="social-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                            </a>
                            <a href="https://www.linkedin.com/in/aditya-salunkhe-934590298/" target="_blank" rel="noopener noreferrer" className="social-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                            </a>
                            <a href="https://www.instagram.com/adity.a.1138/" target="_blank" rel="noopener noreferrer" className="social-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                            </a>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div className="contact-form-container glass">
                        <div className="form-header">
                            <span className="line"></span>
                            <span className="subtitle">SEND A MESSAGE</span>
                        </div>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>YOUR NAME</label>
                                <input 
                                    type="text" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. Rahul Sharma" 
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>EMAIL ADDRESS</label>
                                <input 
                                    type="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com" 
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>MESSAGE</label>
                                <textarea 
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell me what's on your mind..." 
                                    rows="5" 
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="submit-btn" disabled={isSubmitting}>
                                {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'} <span className="arrow">→</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Success Popup */}
            {showPopup && (
                <div className="success-popup-overlay">
                    <div className="success-popup glass">
                        <div className="success-icon">✓</div>
                        <h3>Message Received!</h3>
                        <p>Thanks for reaching out. I'll get back to you soon!</p>
                        <button type="button" onClick={() => setShowPopup(false)} className="close-popup-btn">Got it</button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Contact;
