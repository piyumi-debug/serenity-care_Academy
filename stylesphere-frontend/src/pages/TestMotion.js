import React from 'react';
import { motion } from 'framer-motion';

const TestMotion = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-teal-100 to-purple-100 flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-lg w-full"
            >
                <h2 className="text-3xl font-extrabold text-teal-700 mb-4 tracking-tight">Welcome to SerenityCare 🧘</h2>
                <p className="text-gray-600 leading-relaxed">
                    This animation demonstrates how a world-class mental healthcare app should feel — smooth, peaceful, and delightful. Powered by <strong>Framer Motion</strong>.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6 px-6 py-3 bg-teal-600 text-white rounded-full shadow-lg hover:bg-teal-700 transition"
                    onClick={() => alert("You're calm and focused ✨")}
                >
                    Feel the Calm 💖
                </motion.button>
            </motion.div>
        </div>
    );
};

export default TestMotion;
