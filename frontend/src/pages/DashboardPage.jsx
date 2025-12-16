import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import './DashboardPage.css';

export default function DashboardPage() {
    const { user, token } = useAuth();
    const navigate = useNavigate();
    const [showProjectModal, setShowProjectModal] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [projectData, setProjectData] = useState({
        title: '',
        description: '',
        requiredSkills: '',
        projectScale: 'medium',
        budget: '',
        timeline: '',
        teamSize: '',
        commitment: 'part-time',
        location: 'remote',
        startDate: '',
        deadline: '',
    });
    const [profileData, setProfileData] = useState({
        bio: '',
        skills: '',
        experience: 'junior',
        availability: true,
        companyName: '',
        website: '',
        linkedinProfile: '',
        location: '',
        phoneNumber: '',
    });
    const [stats, setStats] = useState({
        projects: 0,
        connections: 0,
        messages: 0,
    });

    useEffect(() => {
        // In a real app, fetch actual stats from API
        // For now, using placeholder data
        setStats({
            projects: 0,
            connections: 0,
            messages: 0,
        });
    }, []);

    const handleCreateProject = async (e) => {
        e.preventDefault();
        try {
            const skills = projectData.requiredSkills.split(',').map(s => s.trim());
            await api.createProject(token, {
                ...projectData,
                requiredSkills: skills,
            });
            alert('Project created successfully!');
            setShowProjectModal(false);
            alert('Project created successfully!');
            setShowProjectModal(false);
            setProjectData({
                title: '',
                description: '',
                requiredSkills: '',
                projectScale: 'medium',
                budget: '',
                timeline: '',
                teamSize: '',
                commitment: 'part-time',
                location: 'remote',
                startDate: '',
                deadline: '',
            });
        } catch (error) {
            alert('Failed to create project');
        }
    };

    const handleCreateProfile = async (e) => {
        e.preventDefault();
        try {
            const skills = profileData.skills.split(',').map(s => s.trim());
            await api.createProfile(token, {
                ...profileData,
                skills,
            });
            alert('Profile created successfully!');
            setShowProfileModal(false);
            setProfileData({ bio: '', skills: '', experience: 'junior', availability: true });
        } catch (error) {
            alert('Failed to create profile');
        }
    };

    return (
        <div className="dashboard-page">
            <div className="container">
                {/* Header */}
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Welcome back, {user?.name}! 👋</h1>
                        <p className="dashboard-subtitle">Here's what's happening with your projects today</p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-purple">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                <polyline points="9 22 9 12 15 12 15 22" />
                            </svg>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.projects}</div>
                            <div className="stat-label">Projects Posted</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon stat-icon-blue">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.connections}</div>
                            <div className="stat-label">Active Connections</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon stat-icon-pink">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.messages}</div>
                            <div className="stat-label">New Messages</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon stat-icon-cyan">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">85%</div>
                            <div className="stat-label">Profile Complete</div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="section-header">
                    <h2>Quick Actions</h2>
                    <p>Get started with these common tasks</p>
                </div>

                <div className="action-cards-grid">
                    <div className="action-card action-card-primary" onClick={() => setShowProjectModal(true)}>
                        <div className="action-card-icon">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="16" />
                                <line x1="8" y1="12" x2="16" y2="12" />
                            </svg>
                        </div>
                        <h3>Post a Project</h3>
                        <p>Share your idea and find developers</p>
                    </div>

                    <div className="action-card action-card-secondary" onClick={() => navigate('/projects')}>
                        <div className="action-card-icon">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                            </svg>
                        </div>
                        <h3>Browse Projects</h3>
                        <p>Discover exciting opportunities</p>
                    </div>

                    <div className="action-card action-card-accent" onClick={() => navigate('/developers')}>
                        <div className="action-card-icon">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="8.5" cy="7" r="4" />
                                <line x1="20" y1="8" x2="20" y2="14" />
                                <line x1="23" y1="11" x2="17" y2="11" />
                            </svg>
                        </div>
                        <h3>Find Developers</h3>
                        <p>Connect with talented professionals</p>
                    </div>

                    <div className="action-card action-card-gradient" onClick={() => setShowProfileModal(true)}>
                        <div className="action-card-icon">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                        </div>
                        <h3>Complete Profile</h3>
                        <p>Build trust with developers</p>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="section-header mt-xl">
                    <h2>Recent Activity</h2>
                    <p>Stay updated with your latest interactions</p>
                </div>

                <div className="activity-card">
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 6v6l4 2" />
                            </svg>
                        </div>
                        <h3>No recent activity</h3>
                        <p>Start by posting a project or connecting with developers</p>
                    </div>
                </div>
            </div>

            {/* Project Modal */}
            {showProjectModal && (
                <div className="modal-overlay" onClick={() => setShowProjectModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Post a New Project</h2>
                            <button className="modal-close" onClick={() => setShowProjectModal(false)}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        </div>
                        <form onSubmit={handleCreateProject} className="modal-form">
                            <div className="form-group">
                                <label htmlFor="project-title">Project Title</label>
                                <input
                                    id="project-title"
                                    type="text"
                                    className="input"
                                    placeholder="e.g., Mobile App for Fitness Tracking"
                                    value={projectData.title}
                                    onChange={(e) => setProjectData({ ...projectData, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="project-description">Description</label>
                                <textarea
                                    id="project-description"
                                    className="input"
                                    placeholder="Describe your project idea, goals, and requirements..."
                                    value={projectData.description}
                                    onChange={(e) => setProjectData({ ...projectData, description: e.target.value })}
                                    required
                                    rows="4"
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="project-scale">Project Scale</label>
                                    <select
                                        id="project-scale"
                                        className="input"
                                        value={projectData.projectScale}
                                        onChange={(e) => setProjectData({ ...projectData, projectScale: e.target.value })}
                                    >
                                        <option value="small">Small</option>
                                        <option value="medium">Medium</option>
                                        <option value="large">Large</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="project-budget">Budget</label>
                                    <input
                                        id="project-budget"
                                        type="text"
                                        className="input"
                                        placeholder="e.g., $5,000 - $10,000"
                                        value={projectData.budget}
                                        onChange={(e) => setProjectData({ ...projectData, budget: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="project-timeline">Timeline</label>
                                    <input
                                        id="project-timeline"
                                        type="text"
                                        className="input"
                                        placeholder="e.g., 3 months"
                                        value={projectData.timeline}
                                        onChange={(e) => setProjectData({ ...projectData, timeline: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="project-team-size">Team Size</label>
                                    <input
                                        id="project-team-size"
                                        type="number"
                                        className="input"
                                        placeholder="e.g., 3"
                                        value={projectData.teamSize}
                                        onChange={(e) => setProjectData({ ...projectData, teamSize: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="project-commitment">Commitment</label>
                                    <select
                                        id="project-commitment"
                                        className="input"
                                        value={projectData.commitment}
                                        onChange={(e) => setProjectData({ ...projectData, commitment: e.target.value })}
                                    >
                                        <option value="part-time">Part-time</option>
                                        <option value="full-time">Full-time</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="project-location">Location</label>
                                    <input
                                        id="project-location"
                                        type="text"
                                        className="input"
                                        placeholder="e.g., Remote, New York"
                                        value={projectData.location}
                                        onChange={(e) => setProjectData({ ...projectData, location: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="project-start-date">Start Date</label>
                                    <input
                                        id="project-start-date"
                                        type="date"
                                        className="input"
                                        value={projectData.startDate}
                                        onChange={(e) => setProjectData({ ...projectData, startDate: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="project-deadline">Application Deadline</label>
                                    <input
                                        id="project-deadline"
                                        type="date"
                                        className="input"
                                        value={projectData.deadline}
                                        onChange={(e) => setProjectData({ ...projectData, deadline: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="project-skills">Required Skills</label>
                                <input
                                    id="project-skills"
                                    type="text"
                                    className="input"
                                    placeholder="React, Node.js, MongoDB (comma separated)"
                                    value={projectData.requiredSkills}
                                    onChange={(e) => setProjectData({ ...projectData, requiredSkills: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowProjectModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">Create Project</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Profile Modal */}
            {showProfileModal && (
                <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Complete Your Profile</h2>
                            <button className="modal-close" onClick={() => setShowProfileModal(false)}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        </div>
                        <form onSubmit={handleCreateProfile} className="modal-form">
                            <div className="form-group">
                                <label htmlFor="profile-bio">Bio</label>
                                <textarea
                                    id="profile-bio"
                                    className="input"
                                    placeholder="Tell us about yourself, your experience, and what you're passionate about..."
                                    value={profileData.bio}
                                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                                    required
                                    rows="4"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="profile-skills">Skills</label>
                                <input
                                    id="profile-skills"
                                    type="text"
                                    className="input"
                                    placeholder="JavaScript, Python, React, AWS (comma separated)"
                                    value={profileData.skills}
                                    onChange={(e) => setProfileData({ ...profileData, skills: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="profile-company">Company Name (Optional)</label>
                                <input
                                    id="profile-company"
                                    type="text"
                                    className="input"
                                    placeholder="Your Company or Startup Name"
                                    value={profileData.companyName}
                                    onChange={(e) => setProfileData({ ...profileData, companyName: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="profile-website">Website (Optional)</label>
                                <input
                                    id="profile-website"
                                    type="url"
                                    className="input"
                                    placeholder="https://example.com"
                                    value={profileData.website}
                                    onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="profile-linkedin">LinkedIn Profile</label>
                                <input
                                    id="profile-linkedin"
                                    type="url"
                                    className="input"
                                    placeholder="https://linkedin.com/in/yourprofile"
                                    value={profileData.linkedinProfile}
                                    onChange={(e) => setProfileData({ ...profileData, linkedinProfile: e.target.value })}
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="profile-location">Location</label>
                                    <input
                                        id="profile-location"
                                        type="text"
                                        className="input"
                                        placeholder="City, Country"
                                        value={profileData.location}
                                        onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="profile-phone">Phone Number (Optional)</label>
                                    <input
                                        id="profile-phone"
                                        type="tel"
                                        className="input"
                                        placeholder="+1 (555) 000-0000"
                                        value={profileData.phoneNumber}
                                        onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="profile-experience">Experience Level (if applicable)</label>
                                <select
                                    id="profile-experience"
                                    className="input"
                                    value={profileData.experience}
                                    onChange={(e) => setProfileData({ ...profileData, experience: e.target.value })}
                                >
                                    <option value="junior">Junior (0-2 years)</option>
                                    <option value="mid">Mid-Level (3-5 years)</option>
                                    <option value="senior">Senior (6+ years)</option>
                                    <option value="na">Not Applicable</option>
                                </select>
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowProfileModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-accent">Create Profile</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
