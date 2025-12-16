import { Link } from 'react-router-dom';
import './HowItWorksPage.css';

export default function HowItWorksPage() {
    return (
        <div className="how-it-works-page">
            {/* Hero Section */}
            <section className="how-hero">
                <div className="container">
                    <h1 className="how-title">How ProjectMatch Works</h1>
                    <p className="how-subtitle">
                        Connecting visionary idea owners with talented developers to bring innovative projects to life
                    </p>
                </div>
            </section>

            {/* Process Steps */}
            <section className="process-section">
                <div className="container">
                    <h2 className="section-title">Simple 4-Step Process</h2>
                    <p className="section-subtitle">From idea to execution in just a few clicks</p>

                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-number">1</div>
                            <div className="step-icon">💡</div>
                            <h3>Post Your Project</h3>
                            <p>
                                Idea owners create detailed project listings with requirements, budget, timeline, and skills needed.
                                Our platform helps you articulate your vision clearly.
                            </p>
                        </div>

                        <div className="step-card">
                            <div className="step-number">2</div>
                            <div className="step-icon">🔍</div>
                            <h3>Developers Discover</h3>
                            <p>
                                Talented developers browse projects, filter by skills and interests, and find opportunities
                                that match their expertise and passion.
                            </p>
                        </div>

                        <div className="step-card">
                            <div className="step-number">3</div>
                            <div className="step-icon">🤝</div>
                            <h3>Connect & Collaborate</h3>
                            <p>
                                Express interest, connect directly, and start conversations. Our built-in chat system
                                makes communication seamless and efficient.
                            </p>
                        </div>

                        <div className="step-card">
                            <div className="step-number">4</div>
                            <div className="step-icon">🚀</div>
                            <h3>Build Together</h3>
                            <p>
                                Form your dream team, collaborate on the project, and bring your innovative ideas to life.
                                Track progress and celebrate success together.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="benefits-section">
                <div className="container">
                    <div className="benefits-grid">
                        <div className="benefit-side">
                            <h2>For Idea Owners</h2>
                            <div className="benefit-list">
                                <div className="benefit-item">
                                    <span className="benefit-icon">✓</span>
                                    <div>
                                        <h4>Access Top Talent</h4>
                                        <p>Connect with skilled developers across various technologies and expertise levels</p>
                                    </div>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✓</span>
                                    <div>
                                        <h4>Transparent Process</h4>
                                        <p>Clear timelines, budgets, and requirements ensure everyone is on the same page</p>
                                    </div>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✓</span>
                                    <div>
                                        <h4>Build Your Team</h4>
                                        <p>Find developers who are passionate about your vision and committed to success</p>
                                    </div>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✓</span>
                                    <div>
                                        <h4>Save Time & Money</h4>
                                        <p>No recruitment fees, no lengthy hiring processes - just direct connections</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="benefit-side">
                            <h2>For Developers</h2>
                            <div className="benefit-list">
                                <div className="benefit-item">
                                    <span className="benefit-icon">✓</span>
                                    <div>
                                        <h4>Exciting Projects</h4>
                                        <p>Work on innovative ideas that make a real impact on the world</p>
                                    </div>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✓</span>
                                    <div>
                                        <h4>Flexible Opportunities</h4>
                                        <p>Choose projects that match your skills, interests, and availability</p>
                                    </div>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✓</span>
                                    <div>
                                        <h4>Build Your Portfolio</h4>
                                        <p>Gain experience with diverse projects and expand your professional network</p>
                                    </div>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✓</span>
                                    <div>
                                        <h4>Fair Compensation</h4>
                                        <p>Transparent budgets and rates ensure you're paid what you're worth</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="why-section">
                <div className="container">
                    <h2 className="section-title">Why Choose ProjectMatch?</h2>
                    <div className="why-grid">
                        <div className="why-card">
                            <div className="why-icon">🎯</div>
                            <h3>Focused Matching</h3>
                            <p>Our platform intelligently matches projects with developers based on skills, experience, and interests</p>
                        </div>
                        <div className="why-card">
                            <div className="why-icon">💬</div>
                            <h3>Built-in Communication</h3>
                            <p>Real-time chat system keeps all project discussions in one place</p>
                        </div>
                        <div className="why-card">
                            <div className="why-icon">🔒</div>
                            <h3>Secure & Reliable</h3>
                            <p>Verified profiles and secure connections ensure trust and safety</p>
                        </div>
                        <div className="why-card">
                            <div className="why-icon">📊</div>
                            <h3>Track Progress</h3>
                            <p>Monitor project status, milestones, and team collaboration</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Get Started?</h2>
                        <p>Join thousands of idea owners and developers building the future together</p>
                        <div className="cta-buttons">
                            <Link to="/projects" className="btn btn-lg btn-accent">
                                Browse Projects
                            </Link>
                            <Link to="/developers" className="btn btn-lg btn-secondary">
                                Find Developers
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
