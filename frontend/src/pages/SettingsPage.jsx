import './SettingsPage.css';

export default function SettingsPage() {
    return (
        <div className="settings-page">
            <div className="container">
                <h1>Settings</h1>
                <p>Manage your account settings and preferences here.</p>
                <div className="settings-content">
                    <div className="settings-section">
                        <h2>Profile Settings</h2>
                        <p>Update your personal information and password.</p>
                        {/* Placeholder for future settings forms */}
                        <button className="btn btn-secondary">Edit Profile</button>
                    </div>
                    <div className="settings-section">
                        <h2>Notification Preferences</h2>
                        <p>Choose how you want to be notified.</p>
                        <button className="btn btn-secondary">Manage Notifications</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
