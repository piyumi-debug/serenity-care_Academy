import React, { useState, useEffect } from "react";
import { FaCheckCircle, FaTimesCircle, FaUserMd, FaCalendarAlt, FaEnvelope } from "react-icons/fa";
import { getAppointmentRequests, updateAppointmentStatus } from "../api/doctorappointmentApi";

const ManageChanneling = ({ setMessage, setMessageType }) => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [updatingId, setUpdatingId] = useState(null); // For loading state

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const data = await getAppointmentRequests();
                // Ensure data is array and has id
                const validData = Array.isArray(data) ? data : [];
                setAppointments(validData);
            } catch (err) {
                console.error("❌ Failed to load appointments:", err.message);
                setMessage("❌ Failed to load appointments.");
                setMessageType("error");
            } finally {
                setLoading(false);
            }
        };

        fetchAppointments();
    }, [setMessage, setMessageType]);

    const handleStatusChange = async (id, newStatus) => {
        if (!id) {
            setMessage("❌ Invalid appointment ID");
            setMessageType("error");
            return;
        }

        setUpdatingId(id);
        try {
            await updateAppointmentStatus(id, newStatus);
            setAppointments(prev =>
                prev.map(app =>
                    app._id === id ? { ...app, status: newStatus } : app
                )
            );
            setMessage(`✅ Appointment ${newStatus === 'confirmed' ? 'confirmed' : 'completed'}!`);
            setMessageType("success");
        } catch (err) {
            console.error("❌ Failed to update status:", err.message);
            setMessage("❌ Failed to update appointment status.");
            setMessageType("error");
        } finally {
            setUpdatingId(null);
            setTimeout(() => setMessage(""), 5000);
        }
    };

    const filtered = appointments.filter(app =>
        app.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.doctor?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <p className="text-center py-6">Loading appointments...</p>;

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-teal-700 mb-4 flex items-center gap-2">
                <FaUserMd /> Manage Doctor Appointments
            </h2>

            {/* Search */}
            <input
                type="text"
                placeholder="Search by name, doctor, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400"
            />

            {/* Appointments Table */}
            {filtered.length === 0 ? (
                <p className="text-gray-500 text-center">No appointments found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse border border-stone-300 rounded-xl overflow-hidden shadow">
                        <thead className="bg-teal-100 text-teal-800 uppercase text-sm">
                        <tr>
                            <th className="p-3">Patient</th>
                            <th className="p-3">Doctor</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Date</th>
                            <th className="p-3">Notes</th>
                            <th className="p-3">Status</th>
                            <th className="p-3 text-right">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filtered.map((app) => (
                            <tr
                                key={app._id || app.id} // ✅ Critical: unique key
                                className="even:bg-purple-50 hover:bg-purple-100 transition"
                            >
                                <td className="p-3 font-medium">{app.name || "Unnamed"}</td>
                                <td className="p-3">{app.doctor || "—"}</td>
                                <td className="p-3">{app.email || "—"}</td>
                                <td className="p-3">{app.date || "—"}</td>
                                <td className="p-3">{app.message || "—"}</td>
                                <td className="p-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium
                                            ${app.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                            app.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                                                'bg-red-100 text-red-800'}`}
                                        >
                                            {app.status}
                                        </span>
                                </td>
                                <td className="p-3 text-right space-x-2">
                                    {app.status !== 'confirmed' && (
                                        <button
                                            disabled={updatingId === (app._id || app.id)}
                                            onClick={() => handleStatusChange(app._id || app.id, 'confirmed')}
                                            className="text-green-600 hover:text-green-800"
                                            title="Confirm Appointment"
                                        >
                                            {updatingId === (app._id || app.id) ? "Updating..." : <FaCheckCircle />}
                                        </button>
                                    )}
                                    {app.status === 'confirmed' && (
                                        <button
                                            disabled={updatingId === (app._id || app.id)}
                                            onClick={() => handleStatusChange(app._id || app.id, 'completed')}
                                            className="text-blue-600 hover:text-blue-800"
                                            title="Mark as Completed"
                                        >
                                            {updatingId === (app._id || app.id) ? "Updating..." : <FaCheckCircle />}
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ManageChanneling;