import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-logo">
                    <span className="neon-text-green">&lt;</span>
                    Saurabh
                    <span className="neon-text-blue">/&gt;</span>
                </div>

                <p className="copyright">
                    &copy; {new Date().getFullYear()} Saurabh Chauhan. All rights reserved.
                </p>

                <div className="footer-socials">
                    <a href="https://github.com/Saurabhchauhan001" target="_blank" rel="noopener noreferrer">
                        <Github size={20} />
                    </a>
                    {/* Add other social links here */}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
