// src/components/SortSelector.jsx
import React from "react";

const SortSelector = ({ onSort, currentSort, options }) => {
    return (
        <div className="flex items-center gap-4 mb-6">
            <label className="text-sm font-medium text-gray-700">Sort by:</label>
            <select
                value={currentSort?.field || ""}
                onChange={(e) => onSort(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 text-sm"
            >
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default SortSelector;