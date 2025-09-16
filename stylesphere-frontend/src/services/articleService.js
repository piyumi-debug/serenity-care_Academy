import axios from "axios";

const API_URL = "http://localhost:8080/api/articles";

export const getArticles = async () => {
    try {
        const res = await axios.get(API_URL, { withCredentials: true });
        return res.data;
    } catch (err) {
        console.error("Error fetching articles", err.message);
        return [];
    }
};
