import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import axios from "axios";

const ArticlesPage = () => {
    const [articles, setArticles] = useState([]);
    const [expandedId, setExpandedId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const response = await axios.get("http://localhost:8080/api/articles");
                setArticles(response.data);
            } catch (err) {
                setError("Failed to load articles.");
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, []);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const filteredArticles = articles.filter(({ title, author, date }) => {
        const term = searchTerm.toLowerCase();
        return (
            title?.toLowerCase().includes(term) ||
            author?.toLowerCase().includes(term) ||
            date?.toLowerCase().includes(term)
        );
    });

    return (
        <>
            <Header />
            <div className="min-h-screen bg-gradient-to-br from-teal-50 via-sky-50 to-indigo-50 py-12 px-6 sm:px-12">
                <div className="max-w-7xl mx-auto">
                    <motion.h1
                        className="text-4xl font-bold text-center text-teal-700 mb-8"
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        🧘 Mental Health Insights & Articles
                    </motion.h1>

                    {/* Search bar */}
                    <div className="mb-8 max-w-md mx-auto relative">
                        <input
                            type="text"
                            placeholder="Search by title, author, or date..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full border border-gray-300 rounded-full px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm("")}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-700 focus:outline-none"
                            >
                                &#10005;
                            </button>
                        )}
                    </div>

                    {/* Articles grid */}
                    {loading ? (
                        <div className="text-center text-indigo-600">Loading articles...</div>
                    ) : error ? (
                        <div className="text-center text-red-600">{error}</div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                            {filteredArticles.length > 0 ? (
                                filteredArticles.map((article, index) => (
                                    <motion.div
                                        key={article._id}
                                        className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition duration-300"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.15 }}
                                    >
                                        <img
                                            src={article.image}
                                            alt={article.title}
                                            className="w-full h-48 object-cover"
                                        />
                                        <div className="p-5">
                                            <h3 className="text-xl font-semibold text-indigo-700 mb-2">
                                                {article.title}
                                            </h3>
                                            <p className="text-sm text-gray-500 mb-2">
                                                By{" "}
                                                <span className="font-medium text-teal-700">{article.author}</span>{" "}
                                                on {article.date}
                                            </p>
                                            <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                                                {expandedId === article._id
                                                    ? article.summary
                                                    : article.summary.length > 150
                                                        ? article.summary.substring(0, 150) + "..."
                                                        : article.summary}
                                            </p>
                                            {article.summary.length > 150 && (
                                                <button
                                                    onClick={() => toggleExpand(article._id)}
                                                    className="text-sm text-indigo-600 hover:underline hover:text-indigo-800 font-medium"
                                                >
                                                    {expandedId === article._id ? "Show Less ↑" : "Read More →"}
                                                </button>
                                            )}
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <p className="text-center text-gray-600 col-span-full">
                                    No articles found matching "{searchTerm}"
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default ArticlesPage;
