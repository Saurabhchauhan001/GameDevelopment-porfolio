import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Gamepad2, Code } from 'lucide-react';
import ParticleBackground from '../components/ParticleBackground';
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-bg">
                <ParticleBackground />
                <div className="grid-overlay"></div>
                <div className="glow-orb orb-1"></div>
                <div className="glow-orb orb-2"></div>
            </div>

            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-text"
                >
                    <motion.span
                        className="greeting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        Hello, I am
                    </motion.span>

                    <h1 className="glitch-wrapper">
                        <span className="glitch" data-text="Saurabh Chauhan">Saurabh Chauhan</span>
                    </h1>

                    <motion.h2
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                    >
                        <span className="neon-text-green">Game Developer</span> <span className="divider">|</span> <span className="neon-text-blue">Unity Specialist</span>
                    </motion.h2>

                    <motion.p
                        className="bio-snippet"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                    >
                        Crafting immersive digital worlds with C#, Unity, and Modern Web Tech.
                        Turning pixels into experiences.
                    </motion.p>

                    <motion.div
                        className="cta-buttons"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2 }}
                    >
                        <a href="#projects" className="btn btn-primary">
                            <Gamepad2 size={20} />
                            View Games
                        </a>
                        <a href="#contact" className="btn btn-outline">
                            <Code size={20} />
                            Contact Me
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                className="scroll-indicator"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <ChevronDown size={32} color="var(--neon-green)" />
            </motion.div>
        </section>
    );
};

export default Hero;
