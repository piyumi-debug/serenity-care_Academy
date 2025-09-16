import React, { useState, useEffect } from 'react';
import MedicationModal from './MedicationModal'; // Make sure path is correct
import { FaEdit, FaTrash } from 'react-icons/fa';

const MedicationsTab = () => {
    const [medications, setMedications] = useState([]);
    const [editingMedication, setEditingMedication] = useState(null);
    const [medicationSearch, setMedicationSearch] = useState('');
    const [medicationPage, setMedicationPage] = useState(1);
    const medicationsPerPage = 5;

    // Dummy function for pagination (you might already have this)
    const paginate = (items, pageNumber, pageSize) => {
        const startIndex = (pageNumber - 1) * pageSize;
        return items.slice(startIndex, startIndex + pageSize);
    };

    // Search filtering
    const filteredMedications = medications.filter((med) =>
        med.name?.toLowerCase().includes(medicationSearch.toLowerCase())
    );

    // Save/Add Medication Handler
    const handleSaveMedication = (medicationData) => {
        setMedications((prev) => {
            if (medicationData._id || medicationData.id) {
                // Editing
                return prev.map((med) =>
                    med._id === medicationData._id || med.id === medicationData.id
                        ? { ...med, ...medicationData }
                        : med
                );
            } else {
                // Adding new
                return [
                    ...prev,
                    {
                        ...medicationData,
                        _id: Date.now().toString(), // Temporary ID for local use
                    },
                ];
            }
        });
        setEditingMedication(null); // Close modal
    };

    const handleDeleteMedication = (id) => {
        setMedications((prev) => prev.filter((med) => med._id !== id && med.id !== id));
    };

    return (
        <div className="bg-white/90 p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-pink-700">Medication Management</h2>

            <input
                type="text"
                placeholder="Search medications by name..."
                value={medicationSearch}
                onChange={(e) => {
                    setMedicationSearch(e.target.value);
                    setMedicationPage(1);
                }}
                className="mb-4 px-3 py-2 border border-pink-300 rounded-lg w-full max-w-md"
            />

            <button
                onClick={() => setEditingMedication({})}
                className="mb-4 px-6 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition"
            >
                Add New Medication
            </button>

            {editingMedication && (
                <MedicationModal
                    medication={editingMedication}
                    onAdd={handleSaveMedication}
                    onClose={() => setEditingMedication(null)}
                />
            )}

            {filteredMedications.length === 0 ? (
                <p className="text-gray-500">No medications found.</p>
            ) : (
                <table className="w-full text-left border-collapse border border-gray-300 rounded-lg overflow-hidden">
                    <thead className="bg-pink-200 text-pink-800 uppercase">
                    <tr>
                        <th className="border border-gray-300 px-4 py-2">Name</th>
                        <th className="border border-gray-300 px-4 py-2">Price</th>
                        <th className="border border-gray-300 px-4 py-2">Stock</th>
                        <th className="border border-gray-300 px-4 py-2">Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {paginate(filteredMedications, medicationPage, medicationsPerPage).map((med) => (
                        <tr
                            key={med._id || med.id || 'unknown'}
                            className="even:bg-pink-50 hover:bg-pink-100 transition"
                        >
                            <td className="border border-gray-300 px-4 py-2">{med.name || 'Unnamed'}</td>
                            <td className="border border-gray-300 px-4 py-2">
                                Rs. {parseFloat(med.price || 0).toFixed(2)}
                            </td>
                            <td className="border border-gray-300 px-4 py-2">{med.stock || 0}</td>
                            <td className="border border-gray-300 px-4 py-2 text-right space-x-2">
                                <button
                                    onClick={() => setEditingMedication(med)}
                                    className="text-blue-600 hover:text-blue-800"
                                >
                                    <FaEdit />
                                </button>
                                <button
                                    onClick={() => handleDeleteMedication(med._id || med.id)}
                                    className="text-red-600 hover:text-red-800"
                                >
                                    <FaTrash />
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default MedicationsTab;
