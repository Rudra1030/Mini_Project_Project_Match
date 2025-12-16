import './DeveloperDetailsModal.css';

export default function DeveloperDetailsModal({ developer, onClose, onConnect }) {
    if (!developer) return null;

    const skills = JSON.parse(developer.skills);
    const specializations = developer.specializations ? JSON.parse(developer.specializations) : [];
    const languages = developer.languages ? JSON.parse(developer.languages) : [];
    const preferredRoles = developer.preferredRoles ? JSON.parse(developer.preferredRoles) : [];

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>

                <div className="modal-header">
                    <div className="dev-header-content">
                        <div className="dev-avatar-large">{developer.user.name.charAt(0)}</div>
                        <div>
                            <h2>{developer.user.name}</h2>
                            <div className="dev-meta">
                                <span className={`experience-badge ${developer.experience}`}>
                                    {developer.experience}
                                </span>
                                <span className={`availability-badge ${developer.availability ? 'available' : 'unavailable'}`}>
                                    {developer.availability ? '✓ Available' : '✗ Unavailable'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="modal-body">
                    {/* Bio */}
                    <section className="modal-section">
                        <h3>👤 About</h3>
                        <p className="dev-bio-full">{developer.bio}</p>
                    </section>

                    {/* Experience & Rates */}
                    <section className="modal-section">
                        <h3>💼 Experience & Rates</h3>
                        <div className="details-grid">
                            <div className="detail-item">
                                <span className="detail-label">Experience Level</span>
                                <span className="detail-value">{developer.experience}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Years of Experience</span>
                                <span className="detail-value">{developer.yearsOfExperience ? `${developer.yearsOfExperience} years` : 'Not specified'}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Hourly Rate</span>
                                <span className="detail-value">{developer.hourlyRate || 'Not specified'}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Location</span>
                                <span className="detail-value">{developer.location || 'Not specified'}</span>
                            </div>
                        </div>
                    </section>

                    {/* Specializations */}
                    {specializations.length > 0 && (
                        <section className="modal-section">
                            <h3>🎯 Specializations</h3>
                            <div className="tags-list">
                                {specializations.map((spec, idx) => (
                                    <span key={idx} className="spec-tag">{spec}</span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Technical Skills */}
                    <section className="modal-section">
                        <h3>💻 Technical Skills</h3>
                        <div className="skills-list">
                            {skills.map((skill, idx) => (
                                <span key={idx} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </section>

                    {/* Programming Languages */}
                    {languages.length > 0 && (
                        <section className="modal-section">
                            <h3>🔤 Programming Languages</h3>
                            <div className="tags-list">
                                {languages.map((lang, idx) => (
                                    <span key={idx} className="lang-tag">{lang}</span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Preferred Roles */}
                    {preferredRoles.length > 0 && (
                        <section className="modal-section">
                            <h3>🎭 Preferred Roles</h3>
                            <div className="tags-list">
                                {preferredRoles.map((role, idx) => (
                                    <span key={idx} className="role-tag">{role}</span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Links */}
                    <section className="modal-section">
                        <h3>🔗 Links & Portfolio</h3>
                        <div className="links-grid">
                            {developer.portfolioUrl && (
                                <a href={developer.portfolioUrl} target="_blank" rel="noopener noreferrer" className="link-item">
                                    <span className="link-icon">🌐</span>
                                    <span>Portfolio</span>
                                </a>
                            )}
                            {developer.githubUrl && (
                                <a href={developer.githubUrl} target="_blank" rel="noopener noreferrer" className="link-item">
                                    <span className="link-icon">💻</span>
                                    <span>GitHub</span>
                                </a>
                            )}
                            {developer.linkedinUrl && (
                                <a href={developer.linkedinUrl} target="_blank" rel="noopener noreferrer" className="link-item">
                                    <span className="link-icon">💼</span>
                                    <span>LinkedIn</span>
                                </a>
                            )}
                        </div>
                    </section>

                    {/* Contact Info */}
                    <section className="modal-section">
                        <h3>📧 Contact</h3>
                        <div className="contact-info">
                            <div className="contact-item">
                                <span className="contact-label">Email</span>
                                <span className="contact-value">{developer.user.email}</span>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={onClose}>
                        Close
                    </button>
                    <button
                        className="btn btn-accent"
                        onClick={() => {
                            onConnect(developer.userId);
                            onClose();
                        }}
                    >
                        Connect
                    </button>
                </div>
            </div>
        </div>
    );
}
