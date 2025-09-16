import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaUserMd } from "react-icons/fa";
// import { submitContactMessage, getDoctors } from "../api/doctorApi";
import { getDoctors, bookAppointment } from "../api/doctorappointmentApi";
const DoctorChanneling = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        doctor: "",
        date: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [doctors, setDoctors] = useState([]);
    const [loadingDoctors, setLoadingDoctors] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const data = await getDoctors();
                setDoctors(data);
            } catch (error) {
                console.error("❌ Failed to fetch doctors:", error.message);
            } finally {
                setLoadingDoctors(false);
            }
        };
        fetchDoctors();
    }, []);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await bookAppointment(formData);  // <-- updated function name
            setSubmitted(true);
            setFormData({ name: "", email: "", doctor: "", date: "", message: "" });
            setTimeout(() => setSubmitted(false), 15000);
        } catch (error) {
            console.error("❌ Failed to book appointment:", error.message);
            alert("Something went wrong. Please try again.");
        }
    };


    return (
        <div className="min-h-screen bg-gradient-to-tr from-pink-50 via-purple-50 to-rose-50">
            <Header />
            <main className="max-w-5xl mx-auto px-6 py-16">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl font-bold text-center text-purple-900 mb-12"
                >
                    🩺 Doctor Channeling
                </motion.h2>

                <div className="grid gap-12 md:grid-cols-2">
                    {/* Appointment Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="bg-white p-8 rounded-3xl shadow-lg border border-purple-100"
                    >
                        <h3 className="text-2xl font-semibold text-purple-800 mb-6">
                            Book an Appointment
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-purple-800 font-semibold mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>
                            <div>
                                <label className="block text-purple-800 font-semibold mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>
                            <div>
                                <label className="block text-purple-800 font-semibold mb-2">
                                    Select Doctor
                                </label>
                                {loadingDoctors ? (
                                    <p className="text-gray-500">Loading doctors...</p>
                                ) : (
                                    <select
                                        name="doctor"
                                        required
                                        value={formData.doctor}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                    >
                                        <option value="">-- Choose a Doctor --</option>
                                        {doctors.map((doc) => (
                                            <option key={doc.id} value={doc.name}>
                                                {doc.name} ({doc.specialization})
                                            </option>
                                        ))}
                                    </select>
                                )}
                            </div>
                            <div>
                                <label className="block text-purple-800 font-semibold mb-2">
                                    Appointment Date
                                </label>
                                <input
                                    type="date"
                                    name="date"
                                    required
                                    value={formData.date}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>
                            <div>
                                <label className="block text-purple-800 font-semibold mb-2">
                                    Additional Notes
                                </label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
                            >
                                Confirm Appointment
                            </button>
                            {submitted && (
                                <p className="text-green-600 mt-4 font-medium text-center">
                                    ✅ Appointment request sent successfully!
                                </p>
                            )}
                        </form>
                    </motion.div>

                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="flex flex-col gap-6 justify-center text-purple-800"
                    >
                        <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                            <FaUserMd className="text-pink-600" /> Contact Information
                        </h3>
                        <div className="flex items-center gap-4">
                            <FaMapMarkerAlt className="text-xl text-pink-600" />
                            <span>SerenityCare Academy,Sri Lanka</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <FaPhone className="text-xl text-pink-600" />
                            <span>+94 71 131 0123</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <FaEnvelope className="text-xl text-pink-600" />
                            <span>contact@serenitycare.lk</span>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default DoctorChanneling;
