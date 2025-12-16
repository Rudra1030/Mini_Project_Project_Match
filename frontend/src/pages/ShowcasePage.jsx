import { useState } from 'react';
import { Link } from 'react-router-dom';
import './ShowcasePage.css';

export default function ShowcasePage() {
    const [filter, setFilter] = useState('all');

    const showcaseProjects = [
        {
            id: 1,
            title: 'Mental Health Support Chatbot',
            description: 'AI-powered chatbot providing 24/7 mental health support, crisis intervention, and therapy resources. Helping millions access mental health care.',
            impact: 'Healthcare',
            impactMetric: '500K+ users helped',
            image: '🧠',
            technologies: ['AI/ML', 'NLP', 'React', 'Python'],
            status: 'Active',
            team: '4 developers',
            launched: '2024'
        },
        {
            id: 2,
            title: 'Blockchain Voting System',
            description: 'Secure, transparent, and tamper-proof voting system using blockchain technology. Ensuring democratic integrity worldwide.',
            impact: 'Democracy',
            impactMetric: '1M+ votes secured',
            image: '🗳️',
            technologies: ['Blockchain', 'Solidity', 'React', 'Web3'],
            status: 'Active',
            team: '6 developers',
            launched: '2023'
        },
        {
            id: 3,
            title: 'Elderly Care Monitoring System',
            description: 'IoT-based system monitoring elderly health with fall detection, medication reminders, and emergency alerts. Keeping seniors safe.',
            impact: 'Healthcare',
            impactMetric: '100K+ seniors monitored',
            image: '👴',
            technologies: ['IoT', 'React Native', 'TensorFlow', 'AWS'],
            status: 'Active',
            team: '4 developers',
            launched: '2024'
        },
        {
            id: 4,
            title: 'Sustainable Fashion Marketplace',
            description: 'Platform connecting eco-conscious consumers with sustainable fashion brands. Reducing fashion industry carbon footprint.',
            impact: 'Environment',
            impactMetric: '50K tons CO₂ saved',
            image: '♻️',
            technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe'],
            status: 'Active',
            team: '4 developers',
            launched: '2023'
        },
        {
            id: 5,
            title: 'Carbon Footprint Calculator',
            description: 'App tracking personal carbon emissions and suggesting eco-friendly alternatives. Gamifying climate action for millions.',
            impact: 'Environment',
            impactMetric: '2M+ users tracking',
            image: '🌍',
            technologies: ['React Native', 'Node.js', 'Chart.js'],
            status: 'Active',
            team: '2 developers',
            launched: '2024'
        },
        {
            id: 6,
            title: 'Language Learning for Refugees',
            description: 'Free language learning platform helping refugees integrate into new communities through interactive lessons.',
            impact: 'Education',
            impactMetric: '200K+ refugees helped',
            image: '🌐',
            technologies: ['React', 'Python', 'ML', 'Firebase'],
            status: 'Active',
            team: '3 developers',
            launched: '2023'
        },
        {
            id: 7,
            title: 'Food Waste Reduction Network',
            description: 'Connecting restaurants and grocery stores with food banks to redistribute surplus food. Fighting hunger and waste.',
            impact: 'Social Good',
            impactMetric: '10M meals saved',
            image: '🍽️',
            technologies: ['Flutter', 'Firebase', 'Google Maps'],
            status: 'Active',
            team: '3 developers',
            launched: '2024'
        },
        {
            id: 8,
            title: 'Clean Water Access Tracker',
            description: 'Mapping and monitoring clean water access in developing regions. Coordinating aid and infrastructure projects.',
            impact: 'Social Good',
            impactMetric: '5M people reached',
            image: '💧',
            technologies: ['React', 'Node.js', 'MongoDB', 'Maps API'],
            status: 'Active',
            team: '5 developers',
            launched: '2023'
        }
    ];

    const categories = ['all', 'Healthcare', 'Environment', 'Education', 'Democracy', 'Social Good'];

    const filteredProjects = filter === 'all'
        ? showcaseProjects
        : showcaseProjects.filter(p => p.impact === filter);

    return (
        <div className="showcase-page">
            {/* Hero Section */}
            <section className="showcase-hero">
                <div className="container">
                    <h1 className="showcase-title">Projects Making a Difference</h1>
                    <p className="showcase-subtitle">
                        Discover innovative projects built on our platform that are creating positive impact on humanity
                    </p>
                </div>
            </section>

            {/* Filter Section */}
            <section className="filter-section">
                <div className="container">
                    <div className="filter-tabs">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`filter-tab ${filter === cat ? 'active' : ''}`}
                                onClick={() => setFilter(cat)}
                            >
                                {cat === 'all' ? 'All Projects' : cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="showcase-projects">
                <div className="container">
                    <div className="showcase-grid">
                        {filteredProjects.map(project => (
                            <div key={project.id} className="showcase-card">
                                <div className="showcase-image">{project.image}</div>
                                <div className="showcase-content">
                                    <div className="showcase-header">
                                        <span className={`impact-badge ${project.impact.toLowerCase().replace(' ', '-')}`}>
                                            {project.impact}
                                        </span>
                                        <span className="status-badge">{project.status}</span>
                                    </div>
                                    <h3>{project.title}</h3>
                                    <p className="showcase-description">{project.description}</p>

                                    <div className="impact-metric">
                                        <span className="metric-icon">📊</span>
                                        <span className="metric-value">{project.impactMetric}</span>
                                    </div>

                                    <div className="showcase-tech">
                                        {project.technologies.map((tech, idx) => (
                                            <span key={idx} className="tech-tag">{tech}</span>
                                        ))}
                                    </div>

                                    <div className="showcase-footer">
                                        <div className="showcase-meta">
                                            <span>👥 {project.team}</span>
                                            <span>🚀 {project.launched}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="showcase-cta">
                <div className="container">
                    <div className="cta-box">
                        <h2>Have an Impactful Idea?</h2>
                        <p>Join our platform and connect with developers who want to make a difference</p>
                        <Link to="/projects" className="btn btn-lg btn-accent">
                            Post Your Project
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
