import React, { useState } from 'react';

const MedicationModal = ({ medication, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        id: medication?.id || '',
        name: medication?.name || '',
        description: medication?.description || '',
        price: medication?.price || 0,
        manufacturer: medication?.manufacturer || '',
        requiresPrescription: medication?.requiresPrescription || false,
        expiryDate: medication?.expiryDate || '',
        stock: medication?.stock || 0,
        image: medication?.image || '',

        // ✅ Ensure category is preserved
        category: medication?.category || 'Mental Health', // Default if not provided
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSave = () => {
        onSave(formData); // ✅ Sends full data including category
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 relative animate-fadeIn">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500 text-xl font-bold"
                    aria-label="Close modal"
                >
                    &times;
                </button>

                {/* Image Preview */}
                <div className="w-full h-48 md:h-64 rounded-lg overflow-hidden bg-gray-100 mb-4 flex items-center justify-center">
                    <img
                        src={formData.image || 'https://picsum.photos/300/200?text=No+Image'}
                        alt={formData.name || "Medication"}
                        className="object-contain h-full w-auto max-h-full max-w-full"
                    />
                </div>

                {/* Form Fields */}
                <h2 className="text-xl font-semibold text-pink-700 mb-4">Medication Details</h2>

                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Name"
                    className="border px-3 py-2 mb-2 w-full rounded text-sm"
                />

                <input
                    name="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Price (Rs.)"
                    className="border px-3 py-2 mb-2 w-full rounded text-sm"
                />

                <input
                    name="manufacturer"
                    value={formData.manufacturer}
                    onChange={handleChange}
                    placeholder="Manufacturer"
                    className="border px-3 py-2 mb-2 w-full rounded text-sm"
                />

                <input
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="Image URL"
                    className="border px-3 py-2 mb-2 w-full rounded text-sm"
                />

                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="2"
                    placeholder="Description"
                    className="border px-3 py-2 mb-2 w-full rounded text-sm"
                ></textarea>

                {/* ✅ Category Dropdown – All options included */}
                <label className="block mb-2 text-sm font-medium text-gray-700">Category</label>
                <select
                    name="category"
                    value={formData.category} // ✅ This ensures selected value is preserved
                    onChange={handleChange}
                    className="border px-3 py-2 mb-2 w-full rounded text-sm"
                >
                    <option value="Mental Health">🧠 Mental Health</option>
                    <option value="Vitamins">💊 Vitamins</option>
                    <option value="Herbal">🌿 Herbal</option>
                    <option value="Pain Relief">🩹 Pain Relief</option>
                    <option value="Personal Care">🧼 Personal Care</option>
                    <option value="Baby Medicines">👶 Baby Medicines</option>
                    <option value="Prescription">℞ Prescription</option>
                    <option value="Other">📦 Other</option>
                </select>

                <div className="flex items-center mb-2">
                    <label className="inline-flex items-center">
                        <input
                            type="checkbox"
                            name="requiresPrescription"
                            checked={formData.requiresPrescription}
                            onChange={handleChange}
                            className="form-checkbox h-5 w-5 text-pink-600"
                        />
                        <span className="ml-2 text-sm text-gray-700">Requires Prescription</span>
                    </label>
                </div>

                <input
                    name="expiryDate"
                    type="date"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    className="border px-3 py-2 mb-2 w-full rounded text-sm"
                />

                <input
                    name="stock"
                    type="number"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="Stock Quantity"
                    className="border px-3 py-2 mb-2 w-full rounded text-sm"
                />

                <button
                    onClick={handleSave}
                    className="mt-4 bg-pink-600 hover:bg-pink-700 text-white font-semibold w-full py-2 rounded transition duration-200"
                >
                    {medication && (medication.id || medication._id) ? "Update Medication 💊" : "Add New Medication 💊"}
                </button>
            </div>
        </div>
    );
};

export default MedicationModal;