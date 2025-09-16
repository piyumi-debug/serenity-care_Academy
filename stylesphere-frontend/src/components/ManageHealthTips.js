import React, { useState, useEffect } from "react";
import { FaTrash, FaEdit, FaSave, FaTimes, FaExternalLinkAlt, FaRegTimesCircle } from "react-icons/fa";
import { getHealthTips, addHealthTip, deleteHealthTip, updateHealthTip } from "../api/healthTipsApi";

const ManageHealthTips = ({ setMessage, setMessageType }) => {
    const [tips, setTips] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [editingTipId, setEditingTipId] = useState(null);
    const [editedTipMap, setEditedTipMap] = useState({});
    const [popupLink, setPopupLink] = useState(null);
    const [popupThumbnail, setPopupThumbnail] = useState(null);

    const itemsPerPage = 5;

    useEffect(() => {
        const fetchTips = async () => {
            try {
                const res = await getHealthTips();
                setTips(res);
            } catch (err) {
                console.error("❌ Failed to fetch health tips:", err.message);
            }
        };
        fetchTips();
    }, []);

    const filteredTips = tips.filter((tip) =>
        tip.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredTips.length / itemsPerPage);
    const paginate = (items, page, perPage) =>
        items.slice((page - 1) * perPage, page * perPage);

    const handleDeleteTip = async (id) => {
        if (!window.confirm("Are you sure you want to delete this tip?")) return;
        try {
            await deleteHealthTip(id);
            setTips(tips.filter((t) => (t._id || t.id) !== id));
        } catch (err) {
            console.error("❌ Delete failed", err.message);
        }
    };

    const handleUpdateTip = async (id) => {
        if (!window.confirm("Are you sure you want to update this tip?")) return;
        try {
            const updatedTipData = editedTipMap[id];
            if (!updatedTipData) {
                alert("No changes to update.");
                return;
            }
            const updated = await updateHealthTip(id, updatedTipData);
            setTips(tips.map((t) => ((t._id || t.id) === id ? updated : t)));
            setEditingTipId(null);
        } catch (err) {
            console.error("❌ Update failed", err.message);
            alert("Update failed.");
        }
    };

    const isYouTube = (url) => url.includes("youtube.com") || url.includes("youtu.be");

    const getYouTubeEmbed = (url) => {
        try {
            const parsed = new URL(url);
            let videoId = "";
            if (parsed.hostname === "youtu.be") {
                videoId = parsed.pathname.split("/")[1];
            } else if (parsed.hostname.includes("youtube.com")) {
                videoId = parsed.searchParams.get("v");
            }
            return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
        } catch (err) {
            return url;
        }
    };

    const getWebsiteThumbnail = (url) => `https://image.thum.io/get/width/800/crop/600/noanimate/${url}`;

    return (
        <div className="bg-gradient-to-tr from-green-100 via-teal-50 to-sky-100 min-h-screen p-10 rounded-3xl shadow-2xl">
            <h2 className="text-5xl font-extrabold text-sky-700 mb-10 text-center drop-shadow-xl tracking-wide">🌿 Calm Health Tips</h2>

            <AddNewTipForm onTipAdded={(newTip) => setTips([newTip, ...tips])} />

            <div className="mt-10">
                <input
                    type="text"
                    placeholder="🔍 Search health tips..."
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full max-w-md p-3 mb-6 rounded-full border border-sky-300 shadow focus:outline-none focus:ring-2 focus:ring-sky-400 mx-auto block text-center"
                />

                {filteredTips.length === 0 ? (
                    <p className="text-center text-gray-500 italic">No health tips found.</p>
                ) : (
                    <div className="overflow-auto rounded-3xl shadow-xl border border-gray-300 bg-white">
                        <table className="min-w-full text-sm">
                            <thead className="bg-sky-200 text-sky-800">
                            <tr>
                                <th className="text-left py-4 px-4">Title</th>
                                <th className="text-left py-4 px-4">Category</th>
                                <th className="text-left py-4 px-4">Description</th>
                                <th className="text-left py-4 px-4">Link</th>
                                <th className="text-right py-4 px-4">Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {paginate(filteredTips, currentPage, itemsPerPage).map((tip) => {
                                const id = tip._id || tip.id;
                                return (
                                    <tr key={id} className="hover:bg-sky-50 transition-all duration-200">
                                        {editingTipId === id ? (
                                            <>
                                                <td className="py-3 px-4">
                                                    <input
                                                        className="w-full border px-3 py-2 rounded"
                                                        value={editedTipMap[id]?.title || ""}
                                                        onChange={(e) =>
                                                            setEditedTipMap((prev) => ({
                                                                ...prev,
                                                                [id]: {
                                                                    ...prev[id],
                                                                    title: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </td>
                                                <td className="py-3 px-4">
                                                    <select
                                                        className="w-full border px-3 py-2 rounded"
                                                        value={editedTipMap[id]?.category || ""}
                                                        onChange={(e) =>
                                                            setEditedTipMap((prev) => ({
                                                                ...prev,
                                                                [id]: {
                                                                    ...prev[id],
                                                                    category: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    >
                                                        <option>Mental Wellness</option>
                                                        <option>Physical Health</option>
                                                        <option>Diet & Nutrition</option>
                                                        <option>Sleep Hygiene</option>
                                                        <option>Stress Management</option>
                                                    </select>
                                                </td>
                                                <td className="py-3 px-4">
                            <textarea
                                className="w-full border px-3 py-2 rounded"
                                value={editedTipMap[id]?.description || ""}
                                onChange={(e) =>
                                    setEditedTipMap((prev) => ({
                                        ...prev,
                                        [id]: {
                                            ...prev[id],
                                            description: e.target.value,
                                        },
                                    }))
                                }
                            />
                                                </td>
                                                <td className="py-3 px-4">
                                                    <input
                                                        className="w-full border px-3 py-2 rounded"
                                                        value={editedTipMap[id]?.videoUrl || ""}
                                                        onChange={(e) =>
                                                            setEditedTipMap((prev) => ({
                                                                ...prev,
                                                                [id]: {
                                                                    ...prev[id],
                                                                    videoUrl: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </td>
                                                <td className="py-3 px-4 text-right space-x-2">
                                                    <button onClick={() => handleUpdateTip(id)} className="text-green-600 hover:text-green-800"><FaSave /></button>
                                                    <button onClick={() => setEditingTipId(null)} className="text-gray-500 hover:text-gray-700"><FaTimes /></button>
                                                </td>
                                            </>
                                        ) : (
                                            <>
                                                <td className="py-3 px-4 font-semibold text-gray-800">{tip.title}</td>
                                                <td className="py-3 px-4 text-sm text-gray-600">{tip.category}</td>
                                                <td className="py-3 px-4 truncate max-w-xs text-sm text-gray-600">{tip.description}</td>
                                                <td className="py-3 px-4">
                                                    {tip.videoUrl ? (
                                                        <button
                                                            onClick={() => {
                                                                setPopupLink(isYouTube(tip.videoUrl) ? getYouTubeEmbed(tip.videoUrl) : tip.videoUrl);
                                                                setPopupThumbnail(!isYouTube(tip.videoUrl) ? getWebsiteThumbnail(tip.videoUrl) : null);
                                                            }}
                                                            className="text-sky-600 hover:underline flex items-center gap-1"
                                                        >
                                                            <FaExternalLinkAlt /> Preview
                                                        </button>
                                                    ) : (
                                                        <span className="text-gray-400 italic">None</span>
                                                    )}
                                                </td>
                                                <td className="py-3 px-4 text-right space-x-2">
                                                    <button onClick={() => {
                                                        setEditingTipId(id);
                                                        setEditedTipMap({ [id]: { ...tip } });
                                                    }} className="text-sky-600 hover:text-sky-800"><FaEdit /></button>
                                                    <button onClick={() => handleDeleteTip(id)} className="text-red-600 hover:text-red-800"><FaTrash /></button>
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                );
                            })}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="flex justify-center mt-8 gap-6 text-sky-700 font-medium">
                    <button
                        onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
                        disabled={currentPage === 1}
                        className="disabled:text-gray-400 hover:underline"
                    >
                        ← Prev
                    </button>
                    <span>Page {currentPage} of {totalPages || 1}</span>
                    <button
                        onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="disabled:text-gray-400 hover:underline"
                    >
                        Next →
                    </button>
                </div>
            </div>

            {popupLink && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-2xl max-w-4xl w-full shadow-2xl relative">
                        <button
                            onClick={() => {
                                setPopupLink(null);
                                setPopupThumbnail(null);
                            }}
                            className="absolute top-4 right-4 text-gray-600 hover:text-red-600 text-xl"
                        >
                            <FaRegTimesCircle />
                        </button>
                        {popupThumbnail ? (
                            <img src={popupThumbnail} alt="Website Preview" className="rounded-xl w-full h-[400px] object-cover" />
                        ) : (
                            <iframe
                                src={popupLink}
                                className="w-full h-[400px] rounded-xl"
                                title="External Link Preview"
                                frameBorder="0"
                                allowFullScreen
                            />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

const AddNewTipForm = ({ onTipAdded }) => {
    const [successMsg, setSuccessMsg] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const newTip = {
            title: form.title.value,
            category: form.category.value,
            description: form.description.value,
            videoUrl: form.videoUrl.value,
        };
        try {
            const saved = await addHealthTip(newTip);
            onTipAdded(saved);
            form.reset();
            setSuccessMsg("✅ Tip added successfully!");
            setTimeout(() => setSuccessMsg(""), 3000);
        } catch (err) {
            console.error("❌ Failed to add tip:", err.message);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-lg border border-teal-200 mb-12">
            <h3 className="text-2xl font-semibold text-teal-700 mb-6">➕ Add New Tip</h3>
            <div className="grid md:grid-cols-2 gap-6">
                <input name="title" required placeholder="Title" className="border px-4 py-2 rounded-lg" />
                <select name="category" required className="border px-4 py-2 rounded-lg">
                    <option value="">Select Category</option>
                    <option>Mental Wellness</option>
                    <option>Physical Health</option>
                    <option>Diet & Nutrition</option>
                    <option>Sleep Hygiene</option>
                    <option>Stress Management</option>
                </select>
                <textarea name="description" required placeholder="Description" className="md:col-span-2 border px-4 py-2 rounded-lg" />
                <input name="videoUrl" placeholder="Link (YouTube or any website)" className="md:col-span-2 border px-4 py-2 rounded-lg" />
            </div>
            <div className="text-right mt-6">
                <button type="submit" className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition">Add Tip</button>
            </div>
            {successMsg && <p className="text-green-600 mt-4 font-medium">{successMsg}</p>}
        </form>
    );
};

export default ManageHealthTips;
