const API_URL = 'http://localhost:5000/api';

export const api = {
    // Auth
    login: (email, password) =>
        fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        }),

    register: (email, password, name, role) =>
        fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name, role }),
        }),

    // Projects
    getProjects: (filters = {}) => {
        const params = new URLSearchParams(filters);
        return fetch(`${API_URL}/projects?${params}`);
    },

    getProject: (id) => fetch(`${API_URL}/projects/${id}`),

    createProject: (token, data) =>
        fetch(`${API_URL}/projects`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(data),
        }),

    updateProject: (token, id, data) =>
        fetch(`${API_URL}/projects/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(data),
        }),

    expressInterest: (token, projectId, message) =>
        fetch(`${API_URL}/projects/${projectId}/interest`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ message }),
        }),

    // Developers
    getDevelopers: (filters = {}) => {
        const params = new URLSearchParams(filters);
        return fetch(`${API_URL}/developers?${params}`);
    },

    getDeveloper: (id) => fetch(`${API_URL}/developers/${id}`),

    createProfile: (token, data) =>
        fetch(`${API_URL}/developers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(data),
        }),

    updateProfile: (token, id, data) =>
        fetch(`${API_URL}/developers/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(data),
        }),

    // Connections
    getConnections: (token) =>
        fetch(`${API_URL}/connections`, {
            headers: { 'Authorization': `Bearer ${token}` },
        }),

    createConnection: (token, toUserId) =>
        fetch(`${API_URL}/connections`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ toUserId }),
        }),

    approveConnection: (token, id) =>
        fetch(`${API_URL}/connections/${id}/approve`, {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${token}` },
        }),

    // Messages
    getMessages: (token, connectionId) =>
        fetch(`${API_URL}/messages/${connectionId}`, {
            headers: { 'Authorization': `Bearer ${token}` },
        }),

    sendMessage: (token, data) =>
        fetch(`${API_URL}/messages`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(data),
        }),
};
