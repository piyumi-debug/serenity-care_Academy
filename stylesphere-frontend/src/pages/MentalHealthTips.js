import React, { useEffect, useState } from "react";
import { getHealthTips } from "../api/healthTipsApi";

const HealthTips = () => {
    const [tips, setTips] = useState([]);

    useEffect(() => {
        const fetchTips = async () => {
            try {
                const res = await getHealthTips();
                setTips(res);
            } catch (err) {
                console.error("Error loading tips", err.message);
            }
        };
        fetchTips();
    }, []);

    return (
        <div className="p-10">
            <h2 className="text-3xl font-bold text-indigo-700 mb-6">🌿 Health Tips</h2>
            <div className="grid gap-6 md:grid-cols-2">
                {tips.map((tip) => (
                    <div key={tip._id} className="bg-white p-6 rounded-xl shadow border border-gray-100">
                        <h3 className="text-xl font-semibold text-teal-600 mb-2">{tip.title}</h3>
                        <span className="inline-block text-sm text-white bg-indigo-400 px-2 py-1 rounded mb-3">
              {tip.category}
            </span>
                        <p className="text-gray-700">{tip.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HealthTips;
