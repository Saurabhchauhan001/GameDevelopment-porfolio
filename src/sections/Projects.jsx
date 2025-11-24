import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Play } from 'lucide-react';
import '../styles/Projects.css';

const Projects = () => {
    const [filter, setFilter] = useState('all');

    const projects = [
        {
            id: 1,
            title: '2D Platformer (Mario Style)',
            category: 'unity',
            image: 'https://placehold.co/600x400/1a1a1a/00ff9d?text=Platformer+Game',
            description: 'A classic 2D platformer with custom physics, enemy AI, and multiple levels. Built with Unity and C#.',
            tags: ['Unity', 'C#', '2D Physics'],
            links: { demo: '#', github: '#' }
        },
        {
            id: 2,
            title: 'Flappy Bird Clone',
            category: 'unity',
            image: 'https://placehold.co/600x400/1a1a1a/00f3ff?text=Flappy+Clone',
            description: 'An infinite runner game featuring procedural level generation and high-score system.',
            tags: ['Unity', 'C#', 'Mobile'],
            links: { demo: '#', github: '#' }
        },
        {
            id: 3,
            title: 'WWE Fighting Game',
            category: 'unity',
            image: 'https://placehold.co/600x400/1a1a1a/bc13fe?text=Fighting+Game',
            description: 'A 3D fighting game with complex combat mechanics, animations, and local multiplayer support.',
            tags: ['Unity', '3D Animation', 'Combat System'],
            links: { demo: '#', github: '#' }
        },
        {
            id: 4,
            title: 'Tic Tac Toe',
            category: 'web',
            image: 'https://placehold.co/600x400/1a1a1a/ff0055?text=Tic+Tac+Toe',
            description: 'A modern web-based version of Tic Tac Toe with Minimax algorithm for AI opponent.',
            tags: ['React', 'JavaScript', 'AI Algorithm'],
            links: { demo: '#', github: '#' }
        }
    ];

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.category === filter);

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-header"
                >
                    <h2 className="section-title">My <span className="neon-text-blue">Projects</span></h2>
                    <div className="section-line"></div>
                </motion.div>

                <div className="filter-buttons">
                    {['all', 'unity', 'web'].map((cat) => (
                        <button
                            key={cat}
                            className={`filter-btn ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </button>
                    ))}
                </div>

                <motion.div
                    className="projects-grid"
                    layout
                >
                    {filteredProjects.map((project) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            key={project.id}
                            className="project-card glass-panel"
                        >
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="project-overlay">
                                    <a href={project.links.demo} className="icon-btn" title="Play Demo">
                                        <Play size={24} />
                                    </a>
                                    <a href={project.links.github} className="icon-btn" title="View Code">
                                        <Github size={24} />
                                    </a>
                                </div>
                            </div>

                            <div className="project-info">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
