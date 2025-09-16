import React from 'react';
import { Link } from 'react-router-dom';
import { FaMobileAlt, FaArrowDown } from 'react-icons/fa';
import AppLogo from '../images/AppLogo.png'; // Make sure this path is correct

function MeetStylo() {
    return (
        <>
            {/* Main Section */}
            <section className="py-12 px-6 bg-gradient-to-r from-pink-200 via-rose-100 to-pink-100 text-center rounded-3xl my-8 mx-4 shadow-2xl border border-pink-300">
                <h2 className="text-3xl font-extrabold text-pink-800 mb-4 animate-pulse">
                    🧠 Meet Stylo – Your AI Fashion Assistant
                </h2>

                <p className="mb-6 text-lg text-gray-700 max-w-3xl mx-auto">
                    Stylo helps you pick outfits, suggests styles based on weather and location, and finds the best color combinations using the power of AI. It’s your personal stylist, available 24/7!
                </p>

                <Link
                    to="/stylo"
                    className="inline-block bg-black text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-white hover:text-black border-2 border-black transition duration-300 mb-8"
                >
                    👗 Talk to Stylo Now
                </Link>
            </section>

            {/* Eye-Catching Floating Corner Widget */}
            <div className="fixed bottom-6 right-6 z-50 animate-bounce">
                <a
                    href="https://github.com/piyumi-debug/my-student-app/raw/main/app-release.apk "
                    download
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 bg-gradient-to-r from-pink-500 to-red-500 text-white px-5 py-3 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
                >
                    <div className="bg-white p-2 rounded-full">
                        <img
                            src={AppLogo}
                            alt="StyleSphere App Logo"
                            className="w-8 h-8 object-contain rounded-full"
                        />
                    </div>
                    <span className="font-semibold text-sm sm:text-base whitespace-nowrap">Download Our App</span>
                    <FaArrowDown className="opacity-90 group-hover:opacity-100 transition-opacity" />
                </a>
            </div>
        </>
    );
}

export default MeetStylo;