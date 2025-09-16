import React from 'react';
import { FaRobot, FaCalendarCheck, FaBookMedical, FaLock } from 'react-icons/fa';

function WhyChooseUs() {
    const benefits = [
        {
            title: 'AI-Powered Emotional Support',
            desc: 'Receive empathetic, 24/7 emotional support through our AI assistant.',
            icon: <FaRobot className="text-purple-500 text-3xl" />,
        },
        {
            title: 'Easy Appointment Booking',
            desc: 'Quickly schedule sessions with certified therapists that fit your life.',
            icon: <FaCalendarCheck className="text-blue-500 text-3xl" />,
        },
        {
            title: 'Mental Wellness Resources',
            desc: 'Access curated articles, tools, and strategies for daily well-being.',
            icon: <FaBookMedical className="text-green-500 text-3xl" />,
        },
        {
            title: 'Secure & Confidential',
            desc: 'All personal data and conversations are end-to-end encrypted.',
            icon: <FaLock className="text-yellow-500 text-3xl" />,
        }
    ];

    return (
        <section className="py-16 bg-gradient-to-b from-white to-purple-50">
            <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-4xl font-extrabold text-gray-800 mb-12 text-center">
                    Why Choose MindEase?
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {benefits.map((b, idx) => (
                        <li
                            key={idx}
                            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border-l-4 border-purple-400"
                        >
                            <div className="flex items-start space-x-4">
                                <div className="mt-1">{b.icon}</div>
                                <div>
                                    <h3 className="font-bold text-xl text-gray-900">{b.title}</h3>
                                    <p className="text-gray-600 mt-2">{b.desc}</p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default WhyChooseUs;