import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowDown } from 'react-icons/fa';
import AppLogo from '../images/mindease.png'; // Make sure this image exists

function MeetMindEase() {
    return (
        <>
            {/* Intro Section */}
            <section className="py-12 px-6 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 text-center rounded-3xl my-8 mx-4 shadow-2xl border border-purple-300 flex flex-col items-center justify-center">
                <h2 className="text-3xl md:text-4xl font-extrabold text-purple-800 mb-4 animate-pulse">
                    🧠 Meet MindEase – Your AI Mental Health Companion
                </h2>

                <p className="mb-6 text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                    MindEase is your intelligent mental wellness partner — helping you understand your emotions,
                    manage stress, learn about mental health conditions like depression and anxiety, and even book appointments with trusted professionals.
                    Whether you're feeling overwhelmed or just need someone to talk to, MindEase is here — anytime, anywhere.
                </p>
            </section>

            {/* Floating Buttons */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
                {/* Talk to MindEase Button */}
                <Link
                    to="/stylo"
                    className="flex items-center justify-center bg-purple-700 text-white px-6 py-3 rounded-full font-semibold text-lg hover:bg-white hover:text-purple-700 border-2 border-purple-700 transition duration-300 animate-pulse shadow-xl hover:shadow-2xl transform hover:scale-105"
                >
                    💬 Talk to MindEase Now
                </Link>

                {/* Download App Button */}
                <a
                    href="https://github.com/piyumi-debug/CerenityCareAcademy_Pradee/archive/refs/tags/v1.0.1.zip"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-5 py-3 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
                >
                    <div className="bg-white p-2 rounded-full">
                        <img
                            src={AppLogo}
                            alt="MindEase App Logo"
                            className="w-8 h-8 object-contain rounded-full"
                        />
                    </div>
                    <span className="font-semibold text-sm sm:text-base whitespace-nowrap">
                        Download MindEase App
                    </span>
                    <FaArrowDown className="opacity-90 group-hover:opacity-100 transition-opacity" />
                </a>
            </div>
        </>
    );
}

export default MeetMindEase;
