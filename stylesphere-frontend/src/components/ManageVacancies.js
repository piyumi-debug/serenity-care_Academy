import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import { getVacancies, addVacancy, deleteVacancy } from "../api/vacancyApi";
import { Link } from "react-router-dom";

const ManageVacancies = ({ setMessage, setMessageType }) => {
    const [vacancies, setVacancies] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Load vacancies on mount
    useEffect(() => {
        const load = async () => {
            try {
                const data = await getVacancies();
                setVacancies(data || []);
            } catch (err) {
                console.error("Failed to load vacancies", err);
                setVacancies([]);
                // Optional: show error
                if (setMessage) {
                    setMessage("❌ Failed to load vacancies.");
                    setMessageType("error");
                }
            }
        };

        load();
    }, [setMessage, setMessageType]);

    const filteredVacancies = vacancies.filter(v =>
        v.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredVacancies.length / itemsPerPage);

    const paginate = (items, page, perPage) =>
        items.slice((page - 1) * perPage, page * perPage);

    const handleAddVacancy = async (e) => {
        e.preventDefault();
        const newVacancy = {
            id: Date.now(),
            title: e.target.title.value,
            department: e.target.department.value,
            location: e.target.location.value,
            description: e.target.description.value,
        };

        try {
            const saved = await addVacancy(newVacancy);
            setVacancies([saved, ...vacancies]);
            e.target.reset();

            // ✅ Show success message
            if (setMessage && setMessageType) {
                setMessage("✅ Vacancy added successfully!");
                setMessageType("success");
            }
        } catch (err) {
            console.error("Error adding vacancy", err);
            // ❌ Show error message
            if (setMessage && setMessageType) {
                setMessage("❌ Failed to add vacancy.");
                setMessageType("error");
            }
        }
        // Auto-clear message after 3 seconds
        setTimeout(() => setMessage(""), 3000);
    };

    const handleDeleteVacancy = async (id) => {
        if (!window.confirm("Are you sure you want to delete this vacancy?")) return;

        try {
            await deleteVacancy(id);
            setVacancies(vacancies.filter(v => v.id !== id));

            // ✅ Show success message
            if (setMessage && setMessageType) {
                setMessage("✅ Vacancy deleted successfully!");
                setMessageType("success");
            }
        } catch (err) {
            console.error("Error deleting vacancy", err);
            // ❌ Show error
            if (setMessage && setMessageType) {
                setMessage("❌ Failed to delete vacancy.");
                setMessageType("error");
            }
        }
        // Auto-clear message after 3 seconds
        setTimeout(() => setMessage(""), 3000);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-indigo-700 mb-4">💼 Admin: Manage Vacancies</h2>

            {/* Add Vacancy Form */}
            <form onSubmit={handleAddVacancy} className="grid gap-4 mb-6">
                <input name="title" placeholder="Job Title (e.g., Pharmacist)" required
                       className="border rounded px-4 py-2"/>
                <input name="department" placeholder="Department (e.g., Pharmacy)" required
                       className="border rounded px-4 py-2"/>
                <input name="location" placeholder="Location (e.g., Colombo)" required
                       className="border rounded px-4 py-2"/>
                <textarea name="description" placeholder="Job Description..." rows={4} required
                          className="border rounded px-4 py-2"/>
                <button type="submit"
                        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition duration-200">
                    ➕ Add Vacancy
                </button>
            </form>

            <p className="text-sm text-gray-500 mb-6">
                Use this panel to add new job vacancies. Deletion option appears below each vacancy.
            </p>

            <div className="mt-4 flex justify-end">
                <Link to="/admin/applications" className="inline-block">
                    <button
                        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition duration-200">
                        📨 View Applications
                    </button>
                </Link>
            </div>

            {/* Search Input */}
            <input
                type="text"
                placeholder="Search vacancies by title..."
                value={searchTerm}
                onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                }}
                className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
            />

            {/* Vacancies Table */}
            {filteredVacancies.length === 0 ? (
                <p className="text-gray-500 text-center py-6">No vacancies found.</p>
            ) : (
                <>
                    <table
                        className="w-full text-left border-collapse border border-stone-300 rounded-xl overflow-hidden shadow">
                        <thead className="bg-teal-100 text-teal-800 uppercase text-sm">
                        <tr>
                            <th className="p-3">Title</th>
                            <th className="p-3">Department</th>
                            <th className="p-3">Location</th>
                            <th className="p-3 text-right">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {paginate(filteredVacancies, currentPage, itemsPerPage).map((vacancy) => (
                            <tr key={vacancy.id}
                                className="even:bg-purple-50 hover:bg-purple-100 transition duration-200">
                                <td className="p-3">{vacancy.title}</td>
                                <td className="p-3">{vacancy.department || "—"}</td>
                                <td className="p-3">{vacancy.location || "—"}</td>
                                <td className="p-3 text-right">
                                    <button
                                        onClick={() => handleDeleteVacancy(vacancy.id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <FaTrash size={16}/>
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    {/* Pagination */}
                    <div className="flex justify-center mt-6 gap-4 text-teal-600">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                            disabled={currentPage === 1}
                            className="disabled:text-gray-300"
                        >
                            ←
                        </button>
                        <span className="font-medium px-3">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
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

export default ManageVacancies;