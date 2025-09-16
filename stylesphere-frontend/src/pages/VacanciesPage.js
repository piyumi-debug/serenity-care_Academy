// src/pages/VacanciesPage.js
import React, { useEffect, useState } from "react";
import { FaSearch, FaMapMarkerAlt, FaBriefcase, FaEnvelope, FaRegLightbulb } from "react-icons/fa";
import { getVacancies } from "../api/vacancyApi";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../components/Header";

const VacanciesPage = () => {
    const [vacancies, setVacancies] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        const fetchVacancies = async () => {
            try {
                const data = await getVacancies();
                setVacancies(data || []);
            } catch (err) {
                console.error("Failed to load vacancies", err);
                setVacancies([]);
            }
        };

        fetchVacancies();
    }, []);

    const filteredVacancies = vacancies.filter((v) =>
        v.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredVacancies.length / itemsPerPage);
    const paginatedVacancies = filteredVacancies.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <>
            <Header/>
        <div className="min-h-screen bg-gray-900 text-white py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <motion.h1
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl font-extrabold text-center mb-10 bg-gradient-to-r from-teal-400 via-blue-500 to-indigo-500 text-transparent bg-clip-text"
                >
                    💼 Join Our Team – Current Openings
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-10 flex justify-center"
                >
                    <div className="relative w-full max-w-lg">
                        <input
                            type="text"
                            placeholder="Search job title..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="w-full pl-12 pr-4 py-3 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-800 text-white placeholder:text-gray-500 border border-gray-700"
                        />
                        <FaSearch className="absolute left-4 top-3.5 text-indigo-400" />
                    </div>
                </motion.div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-8 list-none p-0">
                    {paginatedVacancies.length === 0 ? (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="col-span-full text-center text-gray-400 py-16 text-xl"
                        >
                            No job vacancies found.
                        </motion.p>
                    ) : (
                        paginatedVacancies.map((vacancy, index) => (
                            <motion.li
                                key={vacancy.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-gradient-to-br from-gray-800 via-gray-900 to-black p-6 rounded-2xl shadow-lg border border-gray-700 hover:shadow-xl transition-shadow"
                            >
                                <h2 className="text-2xl font-bold text-indigo-400 mb-4">{vacancy.title}</h2>
                                <p className="flex items-center text-gray-400 text-sm mb-2">
                                    <FaBriefcase className="mr-2 text-indigo-500" />
                                    <strong className="text-gray-300">Department:</strong> {vacancy.department || "—"}
                                </p>
                                <p className="flex items-center text-gray-400 text-sm mb-4">
                                    <FaMapMarkerAlt className="mr-2 text-red-400" />
                                    <strong className="text-gray-300">Location:</strong> {vacancy.location || "—"}
                                </p>
                                <p className="text-gray-300 text-sm mb-6 line-clamp-4">
                                    {vacancy.description}
                                </p>

                                <div className="flex justify-between items-center mt-auto">
                                    <Link
                                        to={`/apply/${vacancy.id}`}
                                        className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-full text-sm transition-all transform hover:scale-105"
                                    >
                                        <FaRegLightbulb />
                                        Apply Now
                                    </Link>

                                    <a
                                        href={`mailto:careers@stylesphere.com?subject=Job Inquiry - ${vacancy.title}`}
                                        className="flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 transition"
                                    >
                                        <FaEnvelope /> Contact Us
                                    </a>
                                </div>
                            </motion.li>
                        ))
                    )}
                </ul>

                {totalPages > 1 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-center mt-12 gap-4 text-indigo-400 font-medium"
                    >
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 rounded-full bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:text-gray-600 transition"
                        >
                            ← Prev
                        </button>
                        <span className="px-4 py-2 bg-gray-800 rounded-full text-indigo-300">
              Page {currentPage} of {totalPages}
            </span>
                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="px-4 py-2 rounded-full bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:text-gray-600 transition"
                        >
                            Next →
                        </button>
                    </motion.div>
                )}

                <div className="mt-16 text-center text-sm text-gray-500">
                    <p>
                        Still have questions? Email us at{" "}
                        <a
                            href="mailto:support@stylesphere.com"
                            className="text-indigo-400 underline hover:text-indigo-300 transition"
                        >
                            support@stylesphere.com
                        </a>
                    </p>
                </div>
            </div>
        </div>
            </>
    );
};

export default VacanciesPage;
