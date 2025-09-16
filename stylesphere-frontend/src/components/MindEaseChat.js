import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './MindEaseChat.css';

function MindEaseChat() {
    const [messages, setMessages] = useState([
        { sender: 'bot', text: "Hi, I'm MindEase 👂\nI'm here to listen and support you." }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMessage = input;
        setInput('');
        setLoading(true);

        const newMessages = [...messages, { sender: 'user', text: userMessage }];
        setMessages(newMessages);

        try {
            const res = await axios.post('http://localhost:8080/api/chat', `"${userMessage}"`, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const reply = res.data;
            setMessages([...newMessages, { sender: 'bot', text: reply }]);
        } catch (err) {
            setMessages([...newMessages, {
                sender: 'bot',
                text: "Oops! Something went wrong.\nPlease try again or reach out to someone."
            }]);
        }

        setLoading(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') sendMessage();
    };

    return (
        <div className="chat-container">
            <div className="chat-header">
                <h2>🧠 MindEase</h2>
                <p>Your Personal Mental Health Companion</p>
            </div>

            <div className="chat-messages">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`message ${msg.sender === 'user' ? 'user-message' : 'bot-message'}`}
                    >
                        <div className="message-content" style={{ whiteSpace: 'pre-line' }}>
                            {msg.text}
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="message bot-message">
                        <div className="message-content typing-indicator">
                            <span></span><span></span><span></span>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Talk to me... How are you feeling today?"
                    disabled={loading}
                />
                <button onClick={sendMessage} disabled={loading}>
                    {loading ? 'Sending...' : 'Send'}
                </button>
            </div>
        </div>
    );
}

export default MindEaseChat;