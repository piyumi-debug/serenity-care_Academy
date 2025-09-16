import React from 'react';
import { FaBrain, FaBookOpen, FaLightbulb, FaUserFriends, FaRobot, FaHospitalSymbol } from 'react-icons/fa';
import Header from "../components/Header";

const About = () => {
    return (
        <>
            <Header />
            <div className="min-h-screen bg-gradient-to-b from-blue-100 via-blue-50 to-white px-6 py-16 text-center">
                <h2 className="text-5xl font-extrabold text-blue-800 mb-6">🌿 Welcome to MindEase Academy</h2>
                <p className="text-lg text-gray-700 max-w-4xl mx-auto mb-10 leading-relaxed">
                    <span className="font-semibold">MindEase Academy</span> is a transformative digital platform that integrates cutting-edge technology with compassionate care.
                    We aim to make mental healthcare more accessible, personal, and empowering—guided by empathy, research, and innovation.
                </p>

                {/* Vision Section */}
                <div className="bg-white/90 shadow-lg rounded-2xl p-8 max-w-5xl mx-auto text-left mb-12 backdrop-blur-sm">
                    <h3 className="text-2xl font-bold text-blue-600 mb-4">📘 Our Vision</h3>
                    <p className="text-gray-700 leading-relaxed">
                        To build a world where mental wellness is accessible, stigma-free, and human-centered. We envision a compassionate community that empowers individuals
                        to heal, grow, and thrive through intelligent tools and emotional support.
                    </p>
                </div>

                {/* Mission Section */}
                <div className="bg-white/90 shadow-lg rounded-2xl p-8 max-w-5xl mx-auto text-left mb-16 backdrop-blur-sm">
                    <h3 className="text-2xl font-bold text-blue-600 mb-4">🎯 Our Mission</h3>
                    <p className="text-gray-700 leading-relaxed">
                        Our mission is to deliver empathetic and innovative mental health support through a unified digital experience. By combining expert therapy access,
                        AI-driven companionship, and user-focused resources, we aim to support every individual’s emotional journey with care and dignity.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto text-left">
                    <Feature
                        icon={<FaBrain className="text-4xl text-blue-500 mt-1" />}
                        title="AI Mental Support"
                        description="MindMate offers intelligent, compassionate conversations for real-time emotional assistance and mindfulness practice."
                    />
                    <Feature
                        icon={<FaBookOpen className="text-4xl text-green-500 mt-1" />}
                        title="Self-Help Education"
                        description="Engage with interactive lessons to strengthen mental resilience, emotional awareness, and self-growth."
                    />
                    <Feature
                        icon={<FaLightbulb className="text-4xl text-yellow-400 mt-1" />}
                        title="Daily Reflections"
                        description="Receive inspirational affirmations and guided exercises that encourage introspection and healing."
                    />
                    <Feature
                        icon={<FaUserFriends className="text-4xl text-purple-500 mt-1" />}
                        title="Community Support"
                        description="Connect with others through peer groups, shared stories, and collective mental wellness experiences."
                    />
                    <Feature
                        icon={<FaHospitalSymbol className="text-4xl text-pink-500 mt-1" />}
                        title="Hospital Integration"
                        description="Seamlessly book appointments, view records, and manage your therapeutic journey through our integrated system."
                    />
                    <Feature
                        icon={<FaRobot className="text-4xl text-red-400 mt-1" />}
                        title="Empathetic AI Companion"
                        description="More than a chatbot—MindMate is your always-available mental health companion, here to listen and guide."
                    />
                </div>
            </div>
        </>
    );
};

const Feature = ({ icon, title, description }) => (
    <div className="flex items-start gap-4 bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-md hover:shadow-xl transition duration-300">
        {icon}
        <div>
            <h4 className="font-bold text-xl text-gray-800">{title}</h4>
            <p className="text-gray-600">{description}</p>
        </div>
    </div>
);

export default About;
