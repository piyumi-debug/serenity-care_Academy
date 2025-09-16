import React from 'react';
import { Link } from 'react-router-dom';
import bannerImage from '../images/banner.png'; // Your full-width image (1536x1024)

function Banner() {
    return (
        <section className="relative w-full h-screen flex items-center justify-center">
            {/* Full Width Image - Background */}
            <img
                src={bannerImage}
                alt="MindEase Banner"
                className="absolute inset-0 w-full h-full object-cover z-0"
            />

            {/* Centered Content Overlay */}
            <div className="relative z-10 text-center bg-white/60 px-6 py-8 rounded-xl max-w-2xl mx-auto backdrop-blur-sm">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    🧠 Welcome to SerenityCare Academy
                </h2>
                <p className="text-base md:text-lg mb-6">
                    A compassionate space where AI and real care meet — get emotional support, learn about mental
                    wellness, and book appointments, all in one place.
                </p>
                <Link
                    to="/shop"
                    className="bg-white text-purple-700 px-6 py-3 font-semibold rounded-full hover:bg-purple-700 hover:text-white transition inline-block"
                >
                    Pharmacy
                </Link>
            </div>
        </section>
    );
}

export default Banner;