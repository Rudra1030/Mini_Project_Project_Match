import './ProjectDetailsModal.css';

export default function ProjectDetailsModal({ project, onClose, onExpressInterest }) {
    if (!project) return null;

    const formatDate = (dateString) => {
        if (!dateString) return 'Not specified';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    };

    const skills = JSON.parse(project.requiredSkills);

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>

                <div className="modal-header">
                    <h2>{project.title}</h2>
                    <span className={`project-status-badge ${project.status}`}>
                        {project.status.replace('_', ' ')}
                    </span>
                </div>

                <div className="modal-body">
                    {/* Project Overview */}
                    <section className="modal-section">
                        <h3>📋 Project Overview</h3>
                        <p className="project-description-full">{project.description}</p>
                    </section>

                    {/* Project Details Grid */}
                    <section className="modal-section">
                        <h3>📊 Project Details</h3>
                        <div className="details-grid">
                            <div className="detail-item">
                                <span className="detail-label">Scale</span>
                                <span className="detail-value">{project.projectScale || 'Not specified'}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Budget</span>
                                <span className="detail-value">{project.budget || 'Not specified'}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Timeline</span>
                                <span className="detail-value">{project.timeline || 'Not specified'}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Team Size</span>
                                <span className="detail-value">{project.teamSize ? `${project.teamSize} developers` : 'Not specified'}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Commitment</span>
                                <span className="detail-value">{project.commitment || 'Not specified'}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Location</span>
                                <span className="detail-value">{project.location || 'Not specified'}</span>
                            </div>
                        </div>
                    </section>

                    {/* Important Dates */}
                    <section className="modal-section">
                        <h3>📅 Important Dates</h3>
                        <div className="dates-grid">
                            <div className="date-item">
                                <span className="date-icon">🚀</span>
                                <div>
                                    <div className="date-label">Project Start Date</div>
                                    <div className="date-value">{formatDate(project.startDate)}</div>
                                </div>
                            </div>
                            <div className="date-item">
                                <span className="date-icon">⏰</span>
                                <div>
                                    <div className="date-label">Interest Deadline</div>
                                    <div className="date-value">{formatDate(project.deadline)}</div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Required Skills */}
                    <section className="modal-section">
                        <h3>💻 Required Technologies</h3>
                        <div className="skills-list">
                            {skills.map((skill, idx) => (
                                <span key={idx} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </section>

                    {/* Project Owner */}
                    <section className="modal-section">
                        <h3>👤 Project Owner</h3>
                        <div className="owner-info">
                            <div className="owner-avatar">{project.owner.name.charAt(0)}</div>
                            <div>
                                <div className="owner-name">{project.owner.name}</div>
                                <div className="owner-email">{project.owner.email}</div>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={onClose}>
                        Close
                    </button>
                    <button
                        className="btn btn-primary"
                        onClick={() => {
                            onExpressInterest(project.id);
                            onClose();
                        }}
                    >
                        Express Interest
                    </button>
                </div>
            </div>
        </div>
    );
}
