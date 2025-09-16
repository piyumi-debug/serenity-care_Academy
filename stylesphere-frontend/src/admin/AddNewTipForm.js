import React, { useState } from "react";
import { addHealthTip } from "../api/healthTipsApi";

const AddNewTipForm = ({ onTipAdded }) => {
    const [successMsg, setSuccessMsg] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newTip = {
            title: e.target.title.value,
            category: e.target.category.value,
            description: e.target.description.value,
        };

        if (!newTip.title || !newTip.category || !newTip.description) {
            alert("Please fill all fields.");
            return;
        }

        try {
            const saved = await addHealthTip(newTip);
            onTipAdded(saved);
            e.target.reset();
            setSuccessMsg("✅ Tip added successfully!");
            setTimeout(() => setSuccessMsg(""), 3000);
        } catch (err) {
            console.error("❌ Failed to save tip", err.message);
            alert("Could not save tip.");
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-indigo-100 mb-10 shadow-sm">
            <h3 className="text-xl font-semibold text-teal-700 mb-4">➕ Add New Health Tip</h3>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
                <input name="title" placeholder="Tip Title" required className="border border-gray-300 rounded px-4 py-2" />
                <select name="category" required className="border border-gray-300 rounded px-4 py-2">
                    <option value="">Select Category</option>
                    <option>Mental Wellness</option>
                    <option>Physical Health</option>
                    <option>Diet & Nutrition</option>
                    <option>Sleep Hygiene</option>
                    <option>Stress Management</option>
                </select>
                <textarea
                    name="description"
                    rows={3}
                    placeholder="Write your tip here..."
                    required
                    className="md:col-span-2 border border-gray-300 rounded px-4 py-2"
                />
                <div className="md:col-span-2 flex justify-end">
                    <button type="submit" className="bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700 transition">
                        ➕ Add Tip
                    </button>
                </div>
            </form>
            {successMsg && (
                <div className="mt-4 bg-green-100 border border-green-400 text-green-800 px-4 py-2 rounded-lg shadow-sm flex items-center gap-2">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-green-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{successMsg}</span>
                </div>
            )}
        </div>
    );
};

export default AddNewTipForm;
