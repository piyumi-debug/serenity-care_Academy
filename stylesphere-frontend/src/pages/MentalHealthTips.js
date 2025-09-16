import React, { useEffect, useState } from "react";
import { getHealthTips } from "../api/healthTipsApi";
import Header from "../components/Header";
import { motion } from "framer-motion";
import { FaHeartbeat } from "react-icons/fa";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 },
};

const categoryColors = {
    "Mental Wellness": "from-pink-300 to-purple-400 text-purple-900",
    "Physical Health": "from-green-300 to-green-500 text-green-900",
    "Diet & Nutrition": "from-yellow-200 to-yellow-400 text-yellow-900",
    "Sleep Hygiene": "from-blue-300 to-blue-500 text-blue-900",
    "Stress Management": "from-orange-300 to-red-400 text-red-900",
};

const getYouTubeEmbedUrl = (url) => {
    try {
        const parsed = new URL(url);
        let videoId = "";

        if (parsed.hostname === "youtu.be") {
            videoId = parsed.pathname.split("/")[1];
        } else if (parsed.hostname.includes("youtube.com")) {
            videoId = parsed.searchParams.get("v");
        }

        return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    } catch (error) {
        console.error("Invalid YouTube URL:", url);
        return null;
    }
};

const getGradientStartColor = (category) => {
    const gradientClass = categoryColors[category]?.split(" ")[0];
    if (!gradientClass) return "gray";
    return gradientClass.replace("from-", "");
};

const getWebsiteThumbnail = (url) =>
    `https://image.thum.io/get/width/800/crop/600/noanimate/${url}`;

const MentalHealthTips = () => {
    const [tips, setTips] = useState([]);

    useEffect(() => {
        const fetchTips = async () => {
            try {
                const res = await getHealthTips();
                setTips(res);
            } catch (err) {
                console.error("Failed to load tips", err.message);
            }
        };
        fetchTips();
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-tr from-blue-50 via-purple-50 to-pink-50">
            <Header />

            <main className="max-w-7xl mx-auto px-6 py-12">
                <h2 className="flex items-center justify-center gap-3 text-5xl font-extrabold text-purple-900 mb-12 drop-shadow-md select-none">
                    <FaHeartbeat className="text-pink-500 animate-pulse" />
                    Mental Health Tips
                </h2>

                {tips.length === 0 ? (
                    <p className="text-center text-gray-500 text-lg italic">Loading tips...</p>
                ) : (
                    <motion.div
                        className="grid gap-10 md:grid-cols-2 lg:grid-cols-3"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {tips.map((tip) => {
                            const youtubeEmbedUrl = tip.videoUrl ? getYouTubeEmbedUrl(tip.videoUrl) : null;

                            return (
                                <motion.article
                                    key={tip._id}
                                    variants={cardVariants}
                                    whileHover={{
                                        scale: 1.05,
                                        boxShadow:
                                            "0 10px 25px rgba(139, 92, 246, 0.35), 0 6px 10px rgba(139, 92, 246, 0.2)",
                                    }}
                                    className="relative rounded-3xl p-8 border-2 border-transparent cursor-pointer shadow-lg transition-colors bg-white focus:outline-none focus:ring-4 focus:ring-purple-300"
                                    tabIndex={0}
                                    aria-label={`Mental health tip: ${tip.title}`}
                                >
                                    <div
                                        className={`inline-block bg-gradient-to-r ${
                                            categoryColors[tip.category] || "from-gray-300 to-gray-500"
                                        } px-5 py-2 rounded-full font-semibold mb-5 shadow-md select-none`}
                                    >
                                        {tip.category}
                                    </div>

                                    <h3 className="text-2xl font-semibold mb-3 text-purple-900 drop-shadow-sm">
                                        {tip.title}
                                    </h3>

                                    <p className="text-gray-700 leading-relaxed tracking-wide whitespace-pre-line mb-5">
                                        {tip.description}
                                    </p>

                                    {tip.videoUrl && (
                                        <>
                                            {youtubeEmbedUrl ? (
                                                <div className="relative w-full pb-[56.25%] overflow-hidden rounded-lg shadow-lg mt-4">
                                                    <iframe
                                                        className="absolute top-0 left-0 w-full h-full"
                                                        src={youtubeEmbedUrl}
                                                        title={tip.title}
                                                        frameBorder="0"
                                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                        allowFullScreen
                                                    />
                                                </div>
                                            ) : (
                                                <div className="mt-4">
                                                    <img
                                                        src={getWebsiteThumbnail(tip.videoUrl)}
                                                        alt={`Thumbnail preview of ${tip.videoUrl}`}
                                                        className="w-full h-40 rounded-lg shadow object-cover mb-3"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => window.open(tip.videoUrl, "_blank")}
                                                        className="w-full bg-amber-700 text-white text-sm py-2 rounded hover:bg-blue-700 transition"
                                                    >
                                                        🔗 Open Website
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    )}

                                    <span
                                        aria-hidden="true"
                                        className="absolute -top-6 -right-6 w-16 h-16 rounded-full opacity-30 pointer-events-none"
                                        style={{
                                            background: `radial-gradient(circle at center, ${getGradientStartColor(
                                                tip.category
                                            )}, transparent)`,
                                            filter: "blur(40px)",
                                        }}
                                    />
                                </motion.article>
                            );
                        })}
                    </motion.div>
                )}
            </main>
        </div>
    );
};

export default MentalHealthTips;
