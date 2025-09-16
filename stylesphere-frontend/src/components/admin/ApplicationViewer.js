import React, { useEffect, useState } from "react";
import { fetchApplications } from "../../api/applicationApi";
import { FaUser, FaEnvelope, FaGraduationCap, FaPhoneAlt } from "react-icons/fa";

const ApplicationViewer = () => {
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        const loadApplications = async () => {
            try {
                const data = await fetchApplications();
                setApplications(data || []);
            } catch (err) {
                console.error("Failed to load applications", err);
            }
        };
        loadApplications();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <h1 className="text-3xl font-bold text-teal-700 mb-6 text-center">
                📄 Submitted Job Applications
            </h1>

            {applications.length === 0 ? (
                <p className="text-center text-gray-600">No applications found.</p>
            ) : (
                <div className="grid gap-6">
                    {applications.map((app) => (
                        <div
                            key={app.id}
                            className="bg-white p-6 rounded-lg shadow border border-gray-200"
                        >
                            <h2 className="text-xl font-bold text-indigo-600 mb-2 flex items-center gap-2">
                                <FaUser /> {app.fullName}
                            </h2>
                            <p className="text-sm text-gray-700 mb-1">
                                <FaEnvelope className="inline mr-1 text-indigo-500" /> {app.email}
                            </p>
                            <p className="text-sm text-gray-700 mb-1">
                                <FaPhoneAlt className="inline mr-1 text-teal-500" /> {app.phone}
                            </p>
                            <p className="text-sm text-gray-700 mb-1">
                                NIC / Passport: {app.nic}
                            </p>
                            <p className="text-sm text-gray-700 mb-1">
                                <FaGraduationCap className="inline mr-1 text-purple-500" /> {app.qualification}
                            </p>
                            <p className="text-sm text-gray-700 mb-1">Experience: {app.experience}</p>
                            <p className="text-sm text-gray-700 mb-1">
                                <strong>Skills:</strong> {app.skills?.join(", ") || "N/A"}
                            </p>
                            <p className="mt-3 text-sm italic text-gray-800">
                                <strong>Statement:</strong> {app.statement}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ApplicationViewer;
