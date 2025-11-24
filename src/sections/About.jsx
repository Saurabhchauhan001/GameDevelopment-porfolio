import React from 'react';
import { motion } from 'framer-motion';
import { Code, Gamepad, Globe, Cpu, Database, Layers, Download } from 'lucide-react';
import '../styles/About.css';

const About = () => {
    const skills = [
        { name: 'Unity 3D/2D', icon: <Gamepad size={24} />, level: 'Advanced' },
        { name: 'C#', icon: <Code size={24} />, level: 'Advanced' },
        { name: 'React.js', icon: <Globe size={24} />, level: 'Intermediate' },
        { name: 'JavaScript', icon: <Code size={24} />, level: 'Intermediate' },
        { name: 'Game Design', icon: <Layers size={24} />, level: 'Advanced' },
        { name: 'Performance Opt.', icon: <Cpu size={24} />, level: 'Intermediate' },
    ];

    const handleDownloadResume = () => {
        const link = document.createElement('a');
        link.href = '/Saurabh_Chauhan_Resume.txt';
        link.download = 'Saurabh_Chauhan_Resume.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section id="about" className="about-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <h2 className="section-title">About <span className="neon-text-green">Me</span></h2>
                    <div className="section-line"></div>
                </motion.div>

                <div className="about-content">
                    <motion.div
                        className="about-text glass-panel"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p>
                            I'm <span className="highlight">Saurabh Chauhan</span>, a passionate Game Developer and Creative Coder.
                            My journey involves building immersive worlds using <span className="highlight">Unity</span> and crafting interactive web experiences with <span className="highlight">React</span>.
                        </p>
                        <p>
                            I specialize in gameplay mechanics, performance optimization, and creating polished user interfaces.
                            Whether it's a 2D platformer like Mario, a fighting game, or a modern web app, I love bringing ideas to life through code.
                        </p>
                        <div className="stats-row">
                            <div className="stat-item">
                                <span className="stat-number neon-text-blue">5+</span>
                                <span className="stat-label">Game Projects</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number neon-text-purple">3+</span>
                                <span className="stat-label">Web Apps</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number neon-text-green">2+</span>
                                <span className="stat-label">Years Exp.</span>
                            </div>
                        </div>
                        <button className="btn btn-resume" onClick={handleDownloadResume}>
                            <Download size={18} />
                            Download Resume
                        </button>
                    </motion.div>

                    <motion.div
                        className="skills-grid"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {skills.map((skill, index) => (
                            <motion.div
                                key={index}
                                className="skill-card glass-panel"
                                whileHover={{ scale: 1.05, borderColor: 'var(--neon-green)' }}
                            >
                                <div className="skill-icon">{skill.icon}</div>
                                <h3 className="skill-name">{skill.name}</h3>
                                <span className="skill-level">{skill.level}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
