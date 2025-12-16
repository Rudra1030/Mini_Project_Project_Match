import { Link } from 'react-router-dom';
import './CommunityPage.css';

export default function CommunityPage() {
    const testimonials = [
        {
            name: 'Sarah Chen',
            role: 'Idea Owner',
            project: 'Mental Health Chatbot',
            quote: 'I found the perfect team of developers who shared my vision. Together, we built something that\'s helping thousands of people every day.',
            avatar: 'S'
        },
        {
            name: 'Marcus Johnson',
            role: 'Senior Developer',
            quote: 'This platform connected me with projects that truly matter. I\'m not just coding anymore - I\'m making a real difference in the world.',
            avatar: 'M'
        },
        {
            name: 'Elena Rodriguez',
            role: 'Idea Owner',
            project: 'Sustainable Fashion Marketplace',
            quote: 'From idea to launch in 6 months! The developers I met here were professional, passionate, and committed to our environmental mission.',
            avatar: 'E'
        }
    ];

    return (
        <div className="community-page">
            {/* Hero Section */}
            <section className="community-hero">
                <div className="container">
                    <h1 className="community-title">Join Our Thriving Community</h1>
                    <p className="community-subtitle">
                        Connect with thousands of innovators, developers, and changemakers building the future together
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">👥</div>
                            <div className="stat-number">10,000+</div>
                            <div className="stat-label">Active Members</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">🚀</div>
                            <div className="stat-number">500+</div>
                            <div className="stat-label">Projects Launched</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">🤝</div>
                            <div className="stat-number">5,000+</div>
                            <div className="stat-label">Successful Matches</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">🌍</div>
                            <div className="stat-number">50+</div>
                            <div className="stat-label">Countries</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Success Stories */}
            <section className="testimonials-section">
                <div className="container">
                    <h2 className="section-title">Success Stories</h2>
                    <p className="section-subtitle">Hear from our community members</p>

                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, idx) => (
                            <div key={idx} className="testimonial-card">
                                <div className="quote-icon">"</div>
                                <p className="testimonial-quote">{testimonial.quote}</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar">{testimonial.avatar}</div>
                                    <div>
                                        <div className="author-name">{testimonial.name}</div>
                                        <div className="author-role">{testimonial.role}</div>
                                        {testimonial.project && (
                                            <div className="author-project">Project: {testimonial.project}</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Community Features */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Community Features</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">💬</div>
                            <h3>Real-time Chat</h3>
                            <p>Connect instantly with team members and collaborators through our built-in messaging system</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🎯</div>
                            <h3>Smart Matching</h3>
                            <p>Our algorithm connects you with the perfect projects or developers based on skills and interests</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📚</div>
                            <h3>Knowledge Sharing</h3>
                            <p>Learn from experienced developers and share your expertise with the community</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🏆</div>
                            <h3>Recognition</h3>
                            <p>Showcase your successful projects and build your reputation in the community</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Community Guidelines */}
            <section className="guidelines-section">
                <div className="container">
                    <div className="guidelines-box">
                        <h2>Community Guidelines</h2>
                        <div className="guidelines-list">
                            <div className="guideline-item">
                                <span className="guideline-icon">🤝</span>
                                <div>
                                    <h4>Be Respectful</h4>
                                    <p>Treat all community members with respect and professionalism</p>
                                </div>
                            </div>
                            <div className="guideline-item">
                                <span className="guideline-icon">💡</span>
                                <div>
                                    <h4>Share Knowledge</h4>
                                    <p>Help others learn and grow by sharing your expertise</p>
                                </div>
                            </div>
                            <div className="guideline-item">
                                <span className="guideline-icon">🎯</span>
                                <div>
                                    <h4>Stay Focused</h4>
                                    <p>Keep discussions relevant and project-focused</p>
                                </div>
                            </div>
                            <div className="guideline-item">
                                <span className="guideline-icon">🌟</span>
                                <div>
                                    <h4>Deliver Quality</h4>
                                    <p>Commit to excellence in every project you undertake</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="community-cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Join?</h2>
                        <p>Become part of a community that's building the future</p>
                        <div className="cta-buttons">
                            <Link to="/register" className="btn btn-lg btn-accent">
                                Join Community
                            </Link>
                            <Link to="/projects" className="btn btn-lg btn-secondary">
                                Explore Projects
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
