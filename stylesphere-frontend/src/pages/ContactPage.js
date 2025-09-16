import React, { useEffect, useState } from "react";
import { getContact, markMessageAsRead } from "../api/contactApi";

const ContactPage = () => {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const data = await getContact();
                setMessages(data);
            } catch (err) {
                console.error("❌ Failed to fetch messages:", err.message);
            }
        };

        fetchMessages();
    }, []);

    return (
        <div className="p-10 bg-gradient-to-tr from-pink-50 to-rose-100 min-h-screen">
            <h2 className="text-4xl font-bold text-purple-700 mb-8">📩 User Contact Messages</h2>
            {messages.length === 0 ? (
                <p className="text-gray-500 italic">No messages found.</p>
            ) : (
                <div className="overflow-auto rounded-xl shadow-xl bg-white border border-purple-200">
                    <table className="min-w-full text-sm">
                        <thead className="bg-purple-100 text-purple-800">
                        <tr>
                            <th className="text-left py-3 px-4">Name</th>
                            <th className="text-left py-3 px-4">Email</th>
                            <th className="text-left py-3 px-4">Message</th>
                            <th className="text-left py-3 px-4">Status</th>
                        </tr>
                        </thead>
                        <tbody>
                        {messages.map((msg) => (
                            <tr
                                key={msg.id}
                                className={`hover:bg-rose-50 transition ${msg.read ? "" : "bg-yellow-100 font-semibold"}`}
                                onClick={async () => {
                                    if (!msg.read) {
                                        await markMessageAsRead(msg.id);
                                        setMessages((prev) =>
                                            prev.map((m) =>
                                                m.id === msg.id ? { ...m, read: true } : m
                                            )
                                        );
                                    }
                                }}
                            >
                                <td className="py-2 px-4">{msg.name}</td>
                                <td className="py-2 px-4">{msg.email}</td>
                                <td className="py-2 px-4 max-w-sm break-words">{msg.message}</td>
                                <td className="py-2 px-4">{msg.read ? "✅ Read" : "🆕 New"}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ContactPage;
