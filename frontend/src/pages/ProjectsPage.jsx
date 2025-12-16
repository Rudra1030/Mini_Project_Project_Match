import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import ProjectDetailsModal from '../components/ProjectDetailsModal';
import './ProjectsPage.css';

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('');
    const [selectedProject, setSelectedProject] = useState(null);
    const { token, isAuthenticated } = useAuth();

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await api.getProjects();
            const data = await response.json();
            setProjects(data);
        } catch (error) {
            console.error('Failed to fetch projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInterest = async (projectId) => {
        if (!isAuthenticated) {
            alert('Please login to express interest');
            return;
        }

        try {
            await api.expressInterest(token, projectId, '');
            alert('Interest expressed successfully!');
            fetchProjects();
        } catch (error) {
            alert('Failed to express interest');
        }
    };

    const filteredProjects = projects.filter(project =>
        project.title.toLowerCase().includes(filter.toLowerCase()) ||
        project.description.toLowerCase().includes(filter.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="projects-page">
            <div className="container">
                <div className="page-header">
                    <h1>Browse Projects</h1>
                    <p>Find exciting projects that match your skills</p>
                </div>

                <div className="search-bar">
                    <input
                        type="text"
                        className="input"
                        placeholder="Search projects..."
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                </div>

                <div className="grid grid-3">
                    {filteredProjects.map((project) => (
                        <div key={project.id} className="project-card card">
                            <h3>{project.title}</h3>
                            <p className="project-description">{project.description}</p>

                            <div className="project-skills">
                                {JSON.parse(project.requiredSkills).map((skill, idx) => (
                                    <span key={idx} className="tag">{skill}</span>
                                ))}
                            </div>

                            <div className="project-footer">
                                <span className="project-owner">By {project.owner.name}</span>
                                <div className="project-actions">
                                    <button
                                        className="btn btn-secondary btn-sm"
                                        onClick={() => setSelectedProject(project)}
                                    >
                                        More Info
                                    </button>
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => handleInterest(project.id)}
                                        disabled={!isAuthenticated}
                                    >
                                        Express Interest
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <div className="empty-state">
                        <p>No projects found</p>
                    </div>
                )}
            </div>

            {selectedProject && (
                <ProjectDetailsModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                    onExpressInterest={handleInterest}
                />
            )}
        </div>
    );
}
