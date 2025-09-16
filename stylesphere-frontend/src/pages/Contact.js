import React, { useState } from "react";
import Header from "../components/Header";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { submitContactMessage } from "../api/contactApi";


const Contact = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("📨 Sending contact message:", formData);
            await submitContactMessage(formData);
            setSubmitted(true);
            setFormData({ name: "", email: "", message: "" });
            setTimeout(() => setSubmitted(false), 15000);
        } catch (error) {
            console.error("❌ Failed to submit contact message:", error.message);
            alert("❌ Something went wrong. Please try again later.");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-tr from-rose-50 via-purple-50 to-pink-50">
            <Header />
            <main className="max-w-4xl mx-auto px-6 py-16">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl font-bold text-center text-purple-900 mb-12"
                >
                    📬 Get in Touch
                </motion.h2>

                <div className="grid gap-12 md:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="bg-white p-8 rounded-3xl shadow-lg border border-purple-100"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-purple-800 font-semibold mb-2">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>
                            <div>
                                <label className="block text-purple-800 font-semibold mb-2">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>
                            <div>
                                <label className="block text-purple-800 font-semibold mb-2">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
                            >
                                Send Message
                            </button>
                            {submitted && (
                                <p className="text-green-600 mt-4 font-medium text-center">✅ Your message has been sent!</p>
                            )}
                        </form>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="flex flex-col gap-6 justify-center text-purple-800"
                    >
                        <div className="flex items-center gap-4">
                            <FaMapMarkerAlt className="text-xl text-pink-600" />
                            <span>SerenityCare Academy,Sri Lanka</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <FaPhone className="text-xl text-pink-600" />
                            <span>+94 71 131 0123</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <FaEnvelope className="text-xl text-pink-600" />
                            <span>contact@serenitycare.lk</span>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default Contact;
