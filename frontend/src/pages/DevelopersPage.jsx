import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import DeveloperDetailsModal from '../components/DeveloperDetailsModal';
import './DevelopersPage.css';

export default function DevelopersPage() {
    const [developers, setDevelopers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('');
    const [selectedDeveloper, setSelectedDeveloper] = useState(null);
    const { token, isAuthenticated } = useAuth();

    useEffect(() => {
        fetchDevelopers();
    }, []);

    const fetchDevelopers = async () => {
        try {
            const response = await api.getDevelopers();
            const data = await response.json();
            setDevelopers(data);
        } catch (error) {
            console.error('Failed to fetch developers:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleConnect = async (developerId) => {
        if (!isAuthenticated) {
            alert('Please login to connect');
            return;
        }

        try {
            await api.createConnection(token, developerId);
            alert('Connection request sent!');
        } catch (error) {
            alert('Failed to send connection request');
        }
    };

    const filteredDevelopers = developers.filter(dev =>
        dev.user.name.toLowerCase().includes(filter.toLowerCase()) ||
        dev.bio.toLowerCase().includes(filter.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="developers-page">
            <div className="container">
                <div className="page-header">
                    <h1>Find Developers</h1>
                    <p>Connect with talented developers for your projects</p>
                </div>

                <div className="search-bar">
                    <input
                        type="text"
                        className="input"
                        placeholder="Search developers..."
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                </div>

                <div className="grid grid-3">
                    {filteredDevelopers.map((dev) => (
                        <div key={dev.id} className="developer-card card">
                            <div className="dev-header">
                                <div className="dev-avatar">{dev.user.name[0]}</div>
                                <div>
                                    <h3>{dev.user.name}</h3>
                                    <span className="dev-level">{dev.experience}</span>
                                </div>
                            </div>

                            <p className="dev-bio">{dev.bio}</p>

                            <div className="dev-skills">
                                {JSON.parse(dev.skills).map((skill, idx) => (
                                    <span key={idx} className="tag tag-outline">{skill}</span>
                                ))}
                            </div>

                            <div className="dev-footer">
                                <span className={`availability ${dev.availability ? 'available' : 'unavailable'}`}>
                                    {dev.availability ? '✓ Available' : '✗ Unavailable'}
                                </span>
                                <div className="dev-actions">
                                    <button
                                        className="btn btn-secondary btn-sm"
                                        onClick={() => setSelectedDeveloper(dev)}
                                    >
                                        More Info
                                    </button>
                                    <button
                                        className="btn btn-accent btn-sm"
                                        onClick={() => handleConnect(dev.userId)}
                                        disabled={!isAuthenticated}
                                    >
                                        Connect
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredDevelopers.length === 0 && (
                    <div className="empty-state">
                        <p>No developers found</p>
                    </div>
                )}
            </div>

            {selectedDeveloper && (
                <DeveloperDetailsModal
                    developer={selectedDeveloper}
                    onClose={() => setSelectedDeveloper(null)}
                    onConnect={handleConnect}
                />
            )}
        </div>
    );
}
