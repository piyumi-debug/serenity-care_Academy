import React, { useState } from 'react';
import { FaUser, FaRobot } from 'react-icons/fa';

const StyloPage = () => {
    const [messages, setMessages] = useState([
        { sender: 'stylo', text: 'Hi, I’m Stylo! 👋 Tell me the occasion or mood, and I’ll help you dress for it.' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { sender: 'user', text: input };
        const styloReply = {
            sender: 'stylo',
            text: `Stylo thinks... how about something comfy and stylish for "${input}"? 😎`
        };

        setMessages([...messages, userMessage, styloReply]);
        setInput('');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-100 to-pink-200 p-4 flex flex-col items-center">
            <div className="bg-white shadow-xl rounded-xl w-full max-w-2xl p-6 mt-10">
                <h2 className="text-3xl font-bold text-pink-600 text-center mb-6">🧠 Talk to Stylo</h2>
                <div className="h-80 overflow-y-auto mb-4 space-y-4 px-2">
                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`flex items-start ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-sm px-4 py-2 rounded-lg ${
                                    msg.sender === 'user'
                                        ? 'bg-pink-500 text-white'
                                        : 'bg-gray-200 text-gray-800'
                                }`}
                            >
                                <div className="flex items-center space-x-2">
                                    {msg.sender === 'user' ? <FaUser /> : <FaRobot />}
                                    <span>{msg.text}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <form onSubmit={handleSend} className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="E.g. Beach party, Office meeting..."
                        className="flex-1 p-3 rounded-lg border border-gray-300 outline-none"
                    />
                    <button
                        type="submit"
                        className="bg-pink-500 text-white px-5 py-3 rounded-lg font-semibold hover:bg-pink-600 transition"
                    >
                        Send
                    </button>
                </form>
            </div>
        </div>
    );
};

export default StyloPage;
