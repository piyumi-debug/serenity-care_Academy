import React from 'react';
import GuidedMeditation from '../images/GuidedMeditation.jpg';
import MoodTracker from '../images/MoodTracker.jpeg';
import SleepSupport from '../images/SleepSupport.webp';
import BreathingExercise from '../images/BreathingExercise.webp';

const tools = [
    {
        name: 'Guided Meditation',
        description: 'Calm your mind with gentle guided sessions.',
        image: GuidedMeditation,
    },
    {
        name: 'Mood Tracker',
        description: 'Track your emotions and gain insights over time.',
        image: MoodTracker,
    },
    {
        name: 'Sleep Support Audio',
        description: 'Soothing music and sleep routines for better rest.',
        image: SleepSupport,
    },
    {
        name: 'Breathing Exercises',
        description: 'Relieve anxiety with guided breathing techniques.',
        image: BreathingExercise,
    },
];

function FeaturedWellnessTools() {
    return (
        <section className="py-12 px-4 text-center bg-gradient-to-b from-white to-gray-50">
            <h2 className="text-3xl font-bold text-purple-800 mb-6">Featured Wellness Tools</h2>
            <p className="text-gray-600 max-w-xl mx-auto mb-10">
                These tools are designed to help you relax, reflect, and support your mental well-being — anytime you need a moment of peace.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {tools.map((tool, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
                        <img
                            src={tool.image}
                            alt={tool.name}
                            className="w-full h-40 object-cover rounded-md mb-4"
                        />
                        <h3 className="text-lg font-semibold text-purple-700 mb-1">{tool.name}</h3>
                        <p className="text-sm text-gray-600">{tool.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default FeaturedWellnessTools;
