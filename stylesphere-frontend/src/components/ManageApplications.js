import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaRegFileAlt, FaTrash, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const ManageApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const appsPerPage = 10;

    useEffect(() => {
        const fetchApps = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/applications");
                setApplications(res.data || []);
            } catch (err) {
                setError("Failed to load applications.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchApps();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this application?")) {
            try {
                await axios.delete(`http://localhost:8080/api/applications/${id}`);
                setApplications((prev) => prev.filter((a) => a.id !== id));
            } catch (err) {
                alert("Failed to delete application.");
                console.error(err);
            }
        }
    };

    const handleViewedChange = async (id, newValue) => {
        const newViewed = newValue === "Viewed";
        try {
            await axios.patch(`http://localhost:8080/api/applications/${id}`, { viewed: newViewed });
            setApplications(prev =>
                prev.map(app =>
                    app._id === id ? { ...app, viewed: newViewed } : app
                )
            );
        } catch (err) {
            alert("Failed to update viewed status.");
            console.error(err);
        }
    };

    const totalApps = applications.length;
    const totalPages = Math.ceil(totalApps / appsPerPage);
    const indexOfLastApp = currentPage * appsPerPage;
    const indexOfFirstApp = indexOfLastApp - appsPerPage;
    const currentApps = applications.slice(indexOfFirstApp, indexOfLastApp);

    const goToPrevPage = () => {
        if (currentPage > 1) setCurrentPage((p) => p - 1);
    };

    const goToNextPage = () => {
        if (currentPage < totalPages) setCurrentPage((p) => p + 1);
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="bg-gray-900 p-8 rounded-xl shadow-lg max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold mb-6 text-cyan-400 flex items-center gap-3">
                    📬 Job Applications
                </h2>

                {error && <p className="text-red-400 mb-4">{error}</p>}

                {loading ? (
                    <div className="text-center text-gray-300 py-10 text-lg font-medium">Loading...</div>
                ) : (
                    <>
                        <div className="overflow-x-auto rounded-lg border border-gray-700 shadow-sm">
                            <table className="w-full text-left text-gray-300">
                                <thead className="bg-cyan-800 text-cyan-200 uppercase text-sm font-semibold">
                                <tr>
                                    <th className="px-5 py-3">Applicant</th>
                                    <th className="px-5 py-3">Email</th>
                                    <th className="px-5 py-3">Position</th>
                                    <th className="px-5 py-3">Skills</th>
                                    <th className="px-5 py-3">Resume</th>
                                    <th className="px-5 py-3">Available On</th>
                                    <th className="px-5 py-3">Statement</th>
                                    <th className="px-5 py-3 text-center">Viewed</th>
                                    <th className="px-5 py-3 text-right">Actions</th>
                                </tr>
                                </thead>
                                <tbody>
                                {currentApps.length > 0 ? (
                                    currentApps.map((app) => (
                                        <tr
                                            key={app.id}
                                            className="border-b border-gray-700 hover:bg-cyan-900 transition-colors"
                                        >
                                            <td className="px-5 py-4 font-medium">{app.name || "N/A"}</td>
                                            <td className="px-5 py-4">{app.email}</td>
                                            <td className="px-5 py-4">{app.vacancyTitle || "—"}</td>
                                            <td className="px-5 py-4">
                                                <div className="flex flex-wrap gap-1">
                                                    {(app.skills || []).map((skill) => (
                                                        <span key={skill.trim()}>{skill}</span>
                                                    ))
                                                    }
                                                </div>
                                            </td>
                                            <td className="px-5 py-4">
                                                {app.resume ? (
                                                    <a
                                                        href={`http://localhost:8080/api/applications/${app.id}/resume`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-cyan-300 hover:underline flex items-center gap-1"
                                                    >
                                                        <FaRegFileAlt /> View
                                                    </a>
                                                ) : (
                                                    <span className="text-gray-500">No file</span>
                                                )}
                                            </td>
                                            <td className="px-5 py-4">
                                                {app.availability
                                                    ? new Date(app.availability).toLocaleDateString()
                                                    : "—"}
                                            </td>
                                            <td className="px-5 py-4 truncate max-w-xs">{app.statement || "—"}</td>
                                            <td className="px-5 py-4 text-center">
                                                <select
                                                    value={app.viewed ? "Viewed" : "New"}
                                                    onChange={(e) => handleViewedChange(app.id, e.target.value)}
                                                    className={`text-sm px-2 py-1 rounded font-semibold ${
                                                        app.viewed
                                                            ? "bg-green-100 text-green-800"
                                                            : "bg-yellow-100 text-yellow-800"
                                                    }`}
                                                >
                                                    <option value="New">New</option>
                                                    <option value="Viewed">Viewed</option>
                                                </select>

                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                <button
                                                    onClick={() => handleDelete(app.id)}
                                                    className="text-red-600 hover:text-red-800 transition font-semibold"
                                                    title="Delete application"
                                                >
                                                    <FaTrash size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="text-center py-6 text-gray-500 text-lg">
                                            No applications found.
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        </div>

                        {totalPages > 1 && (
                            <div className="flex justify-center items-center gap-4 mt-6">
                                <button
                                    onClick={goToPrevPage}
                                    disabled={currentPage === 1}
                                    className="flex items-center gap-1 px-4 py-2 rounded-md border border-cyan-600 text-cyan-400 font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cyan-700 transition"
                                >
                                    <FaChevronLeft /> Prev
                                </button>
                                <span className="font-semibold text-cyan-300">
                                    Page {currentPage} of {totalPages}
                                </span>
                                <button
                                    onClick={goToNextPage}
                                    disabled={currentPage === totalPages}
                                    className="flex items-center gap-1 px-4 py-2 rounded-md border border-cyan-600 text-cyan-400 font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cyan-700 transition"
                                >
                                    Next <FaChevronRight />
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default ManageApplications;
