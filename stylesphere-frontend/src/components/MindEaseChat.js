import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './MindEaseChat.css';

function MindEaseChat() {
    const [messages, setMessages] = useState([
        { sender: 'bot', text: "Hi, I'm MindEase 🌱\nYour Mental Wellness Companion", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);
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
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        setInput('');
        setLoading(true);

        const newMessages = [...messages, { sender: 'user', text: userMessage, timestamp: time }];
        setMessages(newMessages);

        try {
            const res = await axios.post('http://localhost:8080/api/chat', `"${userMessage}"`, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const reply = res.data || "MindEase: Something went wrong.";
            setMessages([...newMessages, {
                sender: 'bot',
                text: reply,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        } catch (err) {
            setMessages([...newMessages, {
                sender: 'bot',
                text: "Oops! Something went wrong.",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        }

        setLoading(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') sendMessage();
    };

    const toggleVoiceInput = () => {
        setIsListening(!isListening);
        alert(isListening ? "Voice input stopped." : "Voice input started.");
        // TODO: Integrate Web Speech API or backend voice-to-text service
    };

    return (
        <div className="chat-container">
            <div className="chat-header">
                <h2>🌱 MindEase</h2>
                <p>Your Mental Wellness Companion</p>
            </div>

            <div className="chat-messages">
                {messages.map((msg, index) => (
                    <div key={index} className={`message ${msg.sender === 'user' ? 'user-message' : 'bot-message'}`}>
                        <div className="message-content" style={{ whiteSpace: 'pre-line' }}>
                            {msg.text}
                        </div>
                        <span className="timestamp">{msg.timestamp}</span>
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
                <button className="voice-button" onClick={toggleVoiceInput}>
                    {isListening ? '🎙️' : '🎤'}
                </button>
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Talk about your feelings, stress, or ask for advice..."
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