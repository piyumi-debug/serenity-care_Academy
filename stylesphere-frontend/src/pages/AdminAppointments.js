import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import Header from "../components/Header";
// Import your API functions
import { getAppointments, updateAppointmentStatus } from "../api/appApi";

const AdminAppointments = ({ setMessage, setMessageType }) => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const data = await getAppointments();
                setAppointments(data);
            } catch (error) {
                console.error("❌ Failed to fetch appointments:", error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, []);

    const handleStatusChange = async (id, status) => {
        setUpdatingId(id);
        try {
            await updateAppointmentStatus(id, status);
            setAppointments((prev) =>
                prev.map((appt) =>
                    appt.id === id ? { ...appt, status } : appt
                )
            );
            // ✅ Show success message
            setMessage(`✅ Appointment ${status === "confirmed" ? "confirmed" : "marked as completed"}!`);
            setMessageType("success");
        } catch (error) {
            console.error("❌ Failed to update status:", error.message);
            setMessage("❌ Failed to update appointment status.");
            setMessageType("error");
        } finally {
            setUpdatingId(null);
            setTimeout(() => setMessage(""), 13000);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-purple-700 text-xl">Loading appointments...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-tr from-pink-50 via-purple-50 to-rose-50">
            <Header />
            <main className="max-w-6xl mx-auto px-6 py-12">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl font-bold text-purple-900 mb-8 text-center"
                >
                    🗓️ All Appointments
                </motion.h2>

                {appointments.length === 0 ? (
                    <p className="text-center text-purple-700">No appointments found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white rounded-3xl shadow-lg border border-purple-100">
                            <thead className="bg-purple-100 text-purple-800">
                            <tr>
                                <th className="py-3 px-6 text-left">Patient Name</th>
                                <th className="py-3 px-6 text-left">Email</th>
                                <th className="py-3 px-6 text-left">Doctor</th>
                                <th className="py-3 px-6 text-left">Date</th>
                                <th className="py-3 px-6 text-left">Message</th>
                                <th className="py-3 px-6 text-left">Status</th>
                                <th className="py-3 px-6 text-left">Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {appointments.map((appt) => (
                                <motion.tr
                                    key={appt.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                    className="border-b border-purple-100"
                                >
                                    <td className="py-3 px-6">{appt.name}</td>
                                    <td className="py-3 px-6">{appt.email}</td>
                                    <td className="py-3 px-6">{appt.doctor}</td>
                                    <td className="py-3 px-6">{appt.date}</td>
                                    <td className="py-3 px-6">{appt.message}</td>
                                    <td className="py-3 px-6 font-medium">
                                            <span
                                                className={`${
                                                    appt.status === "confirmed"
                                                        ? "text-green-600"
                                                        : appt.status === "completed"
                                                            ? "text-blue-600"
                                                            : "text-red-600"
                                                }`}
                                            >
                                                {appt.status}
                                            </span>
                                    </td>
                                    <td className="py-3 px-6 flex gap-2">
                                        <button
                                            disabled={updatingId === appt.id}
                                            onClick={() =>
                                                handleStatusChange(appt.id, "confirmed")
                                            }
                                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg flex items-center gap-1"
                                        >
                                            <FaCheckCircle /> Confirm
                                        </button>
                                        <button
                                            disabled={updatingId === appt.id}
                                            onClick={() =>
                                                handleStatusChange(appt.id, "completed")
                                            }
                                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg flex items-center gap-1"
                                        >
                                            <FaCheckCircle /> Complete
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminAppointments;
