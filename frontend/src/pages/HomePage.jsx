import { Link } from 'react-router-dom';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './HomePage.css';

export default function HomePage() {
    useScrollAnimation();

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background">
                    <div className="floating-shape shape-1"></div>
                    <div className="floating-shape shape-2"></div>
                    <div className="floating-shape shape-3"></div>
                    <div className="floating-shape shape-4"></div>
                    <div className="floating-shape shape-5"></div>
                </div>
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-badge">
                            <span className="badge-icon">✨</span>
                            <span>Connect. Collaborate. Create.</span>
                        </div>
                        <h1 className="hero-title">
                            Turn Your Ideas Into
                            <span className="gradient-text"> Reality</span>
                        </h1>
                        <p className="hero-subtitle">
                            The ultimate platform connecting visionary idea owners with talented developers.
                            Build amazing projects together, faster than ever before.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/auth" className="btn btn-primary btn-lg">
                                <span>Get Started Free</span>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                            <Link to="/projects" className="btn btn-secondary btn-lg">
                                <span>Browse Projects</span>
                            </Link>
                        </div>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <div className="stat-number">500+</div>
                                <div className="stat-label">Projects</div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <div className="stat-number">1000+</div>
                                <div className="stat-label">Developers</div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <div className="stat-number">2500+</div>
                                <div className="stat-label">Connections</div>
                            </div>
                        </div>

                        <div className="trusted-by">
                            <p className="trusted-label">Trusted by innovators from</p>
                            <div className="company-logos">
                                <div className="company-logo">TechStart</div>
                                <div className="company-logo">InnovateLab</div>
                                <div className="company-logo">FutureBuild</div>
                                <div className="company-logo">DevStudio</div>
                                <div className="company-logo">CodeCraft</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">How It Works</h2>
                        <p className="section-subtitle">Three simple steps to bring your project to life</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon-wrapper">
                                <div className="feature-icon feature-icon-purple">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                </div>
                            </div>
                            <h3>Post Your Idea</h3>
                            <p>Share your vision with our community. Describe your project, required skills, and what you're looking to build.</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon-wrapper">
                                <div className="feature-icon feature-icon-blue">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                </div>
                            </div>
                            <h3>Find Perfect Match</h3>
                            <p>Browse talented developers, review portfolios, and connect with professionals who match your project needs.</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon-wrapper">
                                <div className="feature-icon feature-icon-pink">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                    </svg>
                                </div>
                            </div>
                            <h3>Collaborate & Build</h3>
                            <p>Chat in real-time, discuss project details, and start building your dream project together seamlessly.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* For Developers Section */}
            <section className="for-developers">
                <div className="container">
                    <div className="split-section">
                        <div className="split-content">
                            <div className="content-badge">
                                <span>For Developers</span>
                            </div>
                            <h2>Showcase Your Skills, Build Your Portfolio</h2>
                            <p>Join a thriving community of developers and work on exciting projects that match your expertise.</p>
                            <ul className="feature-list">
                                <li>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    <span>Create your professional developer profile</span>
                                </li>
                                <li>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    <span>Discover projects matching your skills</span>
                                </li>
                                <li>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    <span>Connect directly with project owners</span>
                                </li>
                                <li>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    <span>Build your portfolio with real projects</span>
                                </li>
                            </ul>
                            <Link to="/auth" className="btn btn-accent btn-lg">
                                <span>Join as Developer</span>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                        <div className="split-visual">
                            <div className="code-editor">
                                <div className="editor-header">
                                    <div className="editor-dots">
                                        <span className="dot dot-red"></span>
                                        <span className="dot dot-yellow"></span>
                                        <span className="dot dot-green"></span>
                                    </div>
                                    <div className="editor-title">developer.js</div>
                                </div>
                                <div className="editor-content">
                                    <div className="code-line">
                                        <span className="line-number">1</span>
                                        <span className="code-keyword">const</span> <span className="code-variable">developer</span> = {'{'}
                                    </div>
                                    <div className="code-line">
                                        <span className="line-number">2</span>
                                        <span className="code-indent">  </span><span className="code-property">skills</span>: [<span className="code-string">'React'</span>, <span className="code-string">'Node.js'</span>],
                                    </div>
                                    <div className="code-line">
                                        <span className="line-number">3</span>
                                        <span className="code-indent">  </span><span className="code-property">passion</span>: <span className="code-string">'Building amazing apps'</span>,
                                    </div>
                                    <div className="code-line">
                                        <span className="line-number">4</span>
                                        <span className="code-indent">  </span><span className="code-property">status</span>: <span className="code-string">'Ready to collaborate'</span>,
                                    </div>
                                    <div className="code-line">
                                        <span className="line-number">5</span>
                                        <span className="code-indent">  </span><span className="code-property">available</span>: <span className="code-boolean">true</span>
                                    </div>
                                    <div className="code-line">
                                        <span className="line-number">6</span>
                                        {'}'};
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Turn Your Idea Into Reality?</h2>
                        <p>Join thousands of innovators and builders creating the future, one project at a time.</p>
                        <Link to="/auth" className="btn btn-primary btn-lg btn-cta">
                            <span>Start Your Journey</span>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
