import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { getArticles, addArticle, deleteArticle } from "../api/articleApi";

const ManageArticles = ({ setMessage, setMessageType }) => {
    const [articlesData, setArticlesData] = useState([]);
    const [articleSearch, setArticleSearch] = useState("");
    const [articlePage, setArticlePage] = useState(1);
    const [content, setContent] = useState(""); // Rich text content
    const articlesPerPage = 5;

    useEffect(() => {
        const loadArticles = async () => {
            try {
                const data = await getArticles();
                setArticlesData(data);
            } catch (err) {
                console.error("Failed to load articles", err);
            }
        };
        loadArticles();
    }, []);

    const handleAddArticle = async (e) => {
        e.preventDefault();
        const newArticle = {
            title: e.target.title.value,
            author: e.target.author.value,
            date: e.target.date.value,
            summary: content,
            image: e.target.image.value,
        };

        if (!newArticle.title || !newArticle.author || !newArticle.date || !newArticle.summary || !newArticle.image) {
            setMessage("❌ Please fill in all fields.");
            setMessageType("error");
            return;
        }

        try {
            const savedArticle = await addArticle(newArticle);
            setArticlesData([savedArticle, ...articlesData]);
            e.target.reset();
            setContent("");
            setMessage("✅ Article added successfully!");
            setMessageType("success");
        } catch (err) {
            console.error("Failed to add article", err);
            setMessage("❌ Failed to add article.");
            setMessageType("error");
        }
    };

    const handleDeleteArticle = (id) => {
        if (window.confirm("Are you sure you want to delete this article?")) {
            deleteArticle(id)
                .then(() => {
                    setArticlesData(articlesData.filter((a) => a.id !== id));
                    setMessage("✅ Article deleted successfully!");
                    setMessageType("success");
                })
                .catch((err) => {
                    console.error("Failed to delete article", err);
                    setMessage("❌ Failed to delete article.");
                    setMessageType("error");
                });
        }
    };

    const paginate = (items, page, perPage) =>
        items.slice((page - 1) * perPage, page * perPage);

    const filteredArticles = articlesData.filter((a) =>
        a.title?.toLowerCase().includes(articleSearch.toLowerCase())
    );

    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);

    return (
        <div className="bg-gradient-to-br from-sky-50 via-white to-purple-50 p-8 rounded-2xl shadow-xl">
            <h2 className="text-3xl font-bold text-teal-700 mb-6">🧠 Manage Health Articles</h2>

            {/* Add Article Form */}
            <div className="bg-white p-6 rounded-xl border border-teal-100 mb-10 shadow-sm">
                <h3 className="text-xl font-semibold text-indigo-700 mb-4">➕ Add New Article</h3>
                <form onSubmit={handleAddArticle} className="grid md:grid-cols-2 gap-4">
                    <input name="title" placeholder="Article Title" required className="border border-gray-300 rounded px-4 py-2" />
                    <input name="author" placeholder="Author Name" required className="border border-gray-300 rounded px-4 py-2" />
                    <input name="date" placeholder="Date (e.g., 2025-06-20)" required className="border border-gray-300 rounded px-4 py-2" />
                    <input
                        name="image"
                        placeholder="Image URL"
                        required
                        className="border border-gray-300 rounded px-4 py-2"
                    />
                    <div className="md:col-span-2">
                        <label className="block text-teal-600 mb-2 font-medium">📝 Article Description</label>
                        <ReactQuill value={content} onChange={setContent} theme="snow" />
                    </div>
                    <div className="md:col-span-2">
                        <button type="submit" className="bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700 transition">
                            ➕ Publish
                        </button>
                    </div>
                </form>
            </div>

            {/* Search */}
            <input
                type="text"
                placeholder="🔍 Search articles..."
                value={articleSearch}
                onChange={(e) => {
                    setArticleSearch(e.target.value);
                    setArticlePage(1);
                }}
                className="mb-6 px-4 py-2 border border-indigo-300 rounded-xl w-full max-w-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
            />

            {/* Article List */}
            {filteredArticles.length === 0 ? (
                <p className="text-gray-500 text-center py-6">No articles found.</p>
            ) : (
                <>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse border border-stone-300 rounded-xl overflow-hidden shadow">
                            <thead className="bg-indigo-100 text-indigo-800 uppercase text-sm">
                            <tr>
                                <th className="p-3">Title</th>
                                <th className="p-3">Author</th>
                                <th className="p-3">Date</th>
                                <th className="p-3 text-right">Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {paginate(filteredArticles, articlePage, articlesPerPage).map((article) => (
                                <tr key={article.id} className="even:bg-purple-50 hover:bg-indigo-50 transition duration-200">
                                    <td className="p-3">{article.title}</td>
                                    <td className="p-3">{article.author || "—"}</td>
                                    <td className="p-3">{article.date || "—"}</td>
                                    <td className="p-3 text-right">
                                        <button
                                            onClick={() => handleDeleteArticle(article.id)}
                                            className="text-rose-600 hover:text-rose-800 transition"
                                            title="Delete article"
                                        >
                                            <FaTrash size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-center mt-6 gap-4 text-indigo-700">
                        <button
                            onClick={() => setArticlePage((p) => Math.max(p - 1, 1))}
                            disabled={articlePage === 1}
                            className="disabled:text-gray-300"
                        >
                            ← Prev
                        </button>
                        <span className="font-medium px-3">
              Page {articlePage} of {totalPages}
            </span>
                        <button
                            onClick={() => setArticlePage((p) => Math.min(p + 1, totalPages))}
                            disabled={articlePage === totalPages}
                            className="disabled:text-gray-300"
                        >
                            Next →
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default ManageArticles;
