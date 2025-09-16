import React from 'react';
import { Link } from 'react-router-dom';

const AuthChoice = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-100">
            <h1 className="text-4xl font-bold text-teal-600 mb-8 text-center animate-pulse">
                🌿 Welcome to SerenityCare
            </h1>

            <p className="text-gray-600 mb-10 text-center max-w-md">
                Please log in to continue, or create a new account if you don’t have one yet.
            </p>

            <div className="flex flex-col gap-6">
                <Link
                    to="/login"
                    className="w-64 text-center bg-teal-500 text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition duration-200 shadow-md"
                >
                    🧘 Login
                </Link>

                <Link
                    to="/signup"
                    className="w-64 text-center bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition duration-200 shadow-md"
                >
                    ✨ Sign Up
                </Link>
            </div>
        </div>
    );
};

export default AuthChoice;
