// src/components/ManageDoctors.jsx
import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaUserMd, FaStethoscope, FaCalendarAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import { getDoctors, addDoctor, updateDoctor, deleteDoctor } from "../api/doctorApi";

const ManageDoctors = ({ setMessage, setMessageType }) => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [editingDoctor, setEditingDoctor] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        specialization: "",
        email: "",
        phone: "",
        location: "",
        availableDays: [],
    });

    const itemsPerPage = 5;

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const data = await getDoctors();
            setDoctors(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("❌ Failed to load doctors:", err.message);
            toast.error("Failed to load doctors.");
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (doctor) => {
        const id = doctor._id || doctor.id;
        if (!id) {
            toast.error("Doctor has no ID");
            return;
        }

        setEditingDoctor(id);
        setFormData({
            name: doctor.name || "",
            specialization: doctor.specialization || "",
            email: doctor.email || "",
            phone: doctor.phone || "",
            location: doctor.location || "",
            availableDays: Array.isArray(doctor.availableDays) ? doctor.availableDays : [],
        });
    };

    const handleCancel = () => {
        setEditingDoctor(null);
        setFormData({
            name: "",
            specialization: "",
            email: "",
            phone: "",
            location: "",
            availableDays: [],
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleDayToggle = (day) => {
        setFormData((prev) => ({
            ...prev,
            availableDays: prev.availableDays.includes(day)
                ? prev.availableDays.filter(d => d !== day)
                : [...prev.availableDays, day],
        }));
    };

    const handleSave = async () => {
        try {
            if (!formData.name || !formData.specialization || !formData.email) {
                setMessage("Name, specialization, and email are required.");
                setMessageType("error");
                return;
            }

            if (editingDoctor) {
                const updated = await updateDoctor(editingDoctor, formData);
                setDoctors(prev => prev.map(d => (d._id === updated._id ? updated : d)));
                setMessage("✅ Doctor updated successfully!");
                setMessageType("success");
            } else {
                const newDoc = await addDoctor(formData);
                setDoctors(prev => [newDoc, ...prev]);
                setMessage("✅ Doctor added successfully!");
                setMessageType("success");
            }
            handleCancel();
        } catch (err) {
            console.error("Save error:", err);
            setMessage("❌ Failed to save doctor.");
            setMessageType("error");
        }
        setTimeout(() => setMessage(""), 3000); // Auto-hide
    };

    const handleDelete = async (id) => {
        // Accept full object or just ID
        const docId = id._id || id;
        if (!docId) {
            toast.error("Invalid doctor ID");
            return;
        }

        if (!window.confirm("Delete this doctor? This action cannot be undone.")) return;

        try {
            await deleteDoctor(docId);
            setDoctors(prev => prev.filter(d => d._id !== docId));
            toast.success("🗑️ Doctor deleted successfully!");
        } catch (err) {
            console.error("Delete failed:", err);
            toast.error("❌ Failed to delete doctor. Check console.");
        }
    };


    const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    const filteredDoctors = doctors.filter((d) =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.location?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredDoctors.length / itemsPerPage);
    const paginatedDoctors = filteredDoctors.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="bg-emerald-50/80 p-6 rounded-2xl shadow-xl">
            <h2 className="text-3xl font-semibold mb-5 text-teal-700 flex items-center gap-2">
                <FaUserMd /> Manage Doctors
            </h2>

            {/* Search */}
            <input
                type="text"
                placeholder="Search doctors by name, specialization, or location..."
                value={searchTerm}
                onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                }}
                className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
            />

            {/* Add/Edit Form */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-6 border border-purple-100">
                <h3 className="text-xl font-semibold mb-4 text-purple-800">
                    {editingDoctor ? "Edit Doctor" : "Add New Doctor"}
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                    <input
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                    />
                    <input
                        name="specialization"
                        placeholder="Specialization (e.g., Psychiatrist)"
                        value={formData.specialization}
                        onChange={handleChange}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                    />
                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                    />
                    <input
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                    />
                    <input
                        name="location"
                        placeholder="Clinic Location"
                        value={formData.location}
                        onChange={handleChange}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                    />
                </div>

                {/* Available Days */}
                <div className="mt-4">
                    <label className="block text-purple-800 font-semibold mb-2">Available Days</label>
                    <div className="flex flex-wrap gap-2">
                        {daysOfWeek.map((day) => (
                            <button
                                key={day}
                                type="button"
                                onClick={() => handleDayToggle(day)}
                                className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                                    formData.availableDays.includes(day)
                                        ? "bg-teal-500 text-white"
                                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                }`}
                            >
                                {day.slice(0, 3)}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-6 flex gap-3">
                    <button
                        onClick={handleSave}
                        className="px-6 py-2 bg-gradient-to-r from-teal-500 to-purple-500 text-white rounded-lg hover:from-teal-600 hover:to-purple-600 transition"
                    >
                        {editingDoctor ? "💾 Save Changes" : "➕ Add Doctor"}
                    </button>
                    {editingDoctor && (
                        <button
                            onClick={handleCancel}
                            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </div>

            {/* Doctor List */}
            {loading ? (
                <p className="text-center text-teal-600">Loading doctors...</p>
            ) : (
                <>
                    <table className="w-full text-left border-collapse border border-stone-300 rounded-xl overflow-hidden shadow">
                        <thead className="bg-teal-100 text-teal-800 uppercase text-sm">
                        <tr>
                            <th className="p-3">Name</th>
                            <th className="p-3">Specialization</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Phone</th>
                            <th className="p-3">Location</th>
                            <th className="p-3">Available Days</th>
                            <th className="p-3 text-right">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {paginatedDoctors.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="text-center py-6 text-gray-500">
                                    No doctors found.
                                </td>
                            </tr>
                        ) : (
                            paginatedDoctors.map((doc) => (
                                <tr
                                    key={doc.id || doc._id}
                                    className="even:bg-purple-50 hover:bg-purple-100 transition duration-200"
                                >
                                    <td className="p-3 font-medium">{doc.name}</td>
                                    <td className="p-3">{doc.specialization}</td>
                                    <td className="p-3">{doc.email}</td>
                                    <td className="p-3">{doc.phone}</td>
                                    <td className="p-3">{doc.location || "—"}</td>
                                    <td className="p-3">
                                        {Array.isArray(doc.availableDays) && doc.availableDays.length > 0
                                            ? doc.availableDays.join(", ")
                                            : "Not set"}
                                    </td>
                                    <td className="p-3 text-right space-x-2">
                                        <button
                                            onClick={() => handleEdit(doc)}
                                            className="text-blue-500 hover:text-blue-700"
                                            aria-label="Edit"
                                        >
                                            <FaEdit />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(doc.id || doc._id)}
                                            className="text-rose-500 hover:text-rose-700"
                                            aria-label="Delete"
                                        >
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>

                    {/* Pagination */}
                    <div className="flex justify-center mt-6 gap-4 text-teal-600">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="disabled:text-gray-300"
                        >
                            ←
                        </button>
                        <span className="font-medium px-3">
              Page {currentPage} of {totalPages || 1}
            </span>
                        <button
                            onClick={() =>
                                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                            }
                            disabled={currentPage === totalPages}
                            className="disabled:text-gray-300"
                        >
                            →
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default ManageDoctors;