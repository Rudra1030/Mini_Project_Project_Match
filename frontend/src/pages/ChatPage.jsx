import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import './ChatPage.css';

export default function ChatPage() {
    const [connections, setConnections] = useState([]);
    const [selectedConnection, setSelectedConnection] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const { token, user } = useAuth();

    useEffect(() => {
        fetchConnections();
    }, []);

    useEffect(() => {
        if (selectedConnection) {
            fetchMessages(selectedConnection.id);
        }
    }, [selectedConnection]);

    const fetchConnections = async () => {
        try {
            const response = await api.getConnections(token);
            const data = await response.json();
            const approved = data.filter(conn => conn.status === 'approved');
            setConnections(approved);
        } catch (error) {
            console.error('Failed to fetch connections:', error);
        }
    };

    const fetchMessages = async (connectionId) => {
        try {
            const response = await api.getMessages(token, connectionId);
            const data = await response.json();
            setMessages(data);
        } catch (error) {
            console.error('Failed to fetch messages:', error);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedConnection) return;

        const otherUser = selectedConnection.fromUserId === user.id
            ? selectedConnection.toUser
            : selectedConnection.fromUser;

        try {
            await api.sendMessage(token, {
                connectionId: selectedConnection.id,
                receiverId: otherUser.id,
                content: newMessage,
            });
            setNewMessage('');
            fetchMessages(selectedConnection.id);
        } catch (error) {
            console.error('Failed to send message:', error);
        }
    };

    const getOtherUser = (connection) => {
        return connection.fromUserId === user.id
            ? connection.toUser
            : connection.fromUser;
    };

    return (
        <div className="chat-page">
            <div className="container">
                <div className="chat-container card">
                    {/* Connections Sidebar */}
                    <div className="connections-sidebar">
                        <h3>Connections</h3>
                        <div className="connections-list">
                            {connections.map((conn) => {
                                const otherUser = getOtherUser(conn);
                                return (
                                    <div
                                        key={conn.id}
                                        className={`connection-item ${selectedConnection?.id === conn.id ? 'active' : ''}`}
                                        onClick={() => setSelectedConnection(conn)}
                                    >
                                        <div className="connection-avatar">{otherUser.name[0]}</div>
                                        <div className="connection-info">
                                            <div className="connection-name">{otherUser.name}</div>
                                            <div className="connection-email">{otherUser.email}</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        {connections.length === 0 && (
                            <p className="empty-message">No approved connections yet</p>
                        )}
                    </div>

                    {/* Chat Area */}
                    <div className="chat-area">
                        {selectedConnection ? (
                            <>
                                <div className="chat-header">
                                    <h3>{getOtherUser(selectedConnection).name}</h3>
                                </div>
                                <div className="messages-container">
                                    {messages.map((msg) => (
                                        <div
                                            key={msg.id}
                                            className={`message ${msg.senderId === user.id ? 'sent' : 'received'}`}
                                        >
                                            <div className="message-content">{msg.content}</div>
                                            <div className="message-time">
                                                {new Date(msg.createdAt).toLocaleTimeString()}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <form onSubmit={handleSendMessage} className="message-form">
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="Type a message..."
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                    />
                                    <button type="submit" className="btn btn-primary">Send</button>
                                </form>
                            </>
                        ) : (
                            <div className="no-chat-selected">
                                <p>Select a connection to start chatting</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
