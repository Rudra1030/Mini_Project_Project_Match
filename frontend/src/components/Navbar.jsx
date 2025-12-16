import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const isDashboard = location.pathname === '/dashboard';

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="logo">
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-icon">
                            <path d="M16 2L2 9L16 16L30 9L16 2Z" fill="url(#logo-gradient-1)" />
                            <path d="M2 23L16 30L30 23V9L16 16L2 9V23Z" fill="url(#logo-gradient-2)" fillOpacity="0.8" />
                            <defs>
                                <linearGradient id="logo-gradient-1" x1="16" y1="2" x2="16" y2="16" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#6366f1" />
                                    <stop offset="1" stopColor="#8b5cf6" />
                                </linearGradient>
                                <linearGradient id="logo-gradient-2" x1="16" y1="9" x2="16" y2="30" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#3b82f6" />
                                    <stop offset="1" stopColor="#6366f1" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span className="logo-text">ProjectMatch</span>
                    </Link>

                    <div className="nav-links">
                        {isDashboard ? (
                            <>
                                <Link to="/dashboard" className="nav-link">Overview</Link>
                                <Link to="/projects" className="nav-link">My Projects</Link>
                                <Link to="/chat" className="nav-link">Messages</Link>
                                <Link to="/settings" className="nav-link">Settings</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/projects" className="nav-link">Projects</Link>
                                <Link to="/developers" className="nav-link">Developers</Link>
                                <Link to="/how-it-works" className="nav-link">How it Works</Link>
                                <Link to="/showcase" className="nav-link">Showcase</Link>
                                <Link to="/community" className="nav-link">Community</Link>
                                <Link to="/blog" className="nav-link">Blog</Link>
                                <Link to="/support" className="nav-link">Support</Link>
                            </>
                        )}

                        {isAuthenticated ? (
                            <>
                                {!isDashboard && <Link to="/dashboard" className="nav-link">Dashboard</Link>}
                                {!isDashboard && <Link to="/chat" className="nav-link">Chat</Link>}
                                <div className="user-menu">
                                    <span className="user-name">{user?.name}</span>
                                    <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <Link to="/auth" className="btn btn-primary btn-sm">
                                Get Started
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
