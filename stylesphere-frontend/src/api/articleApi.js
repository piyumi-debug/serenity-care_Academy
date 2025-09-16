import axios from "axios";

const API_URL = "http://localhost:8080/api/articles";

export const getArticles = async () => {
    const res = await axios.get(API_URL);
    return res.data;
};

export const addArticle = async (article) => {
    const res = await axios.post(API_URL, article);
    return res.data;
};

export const deleteArticle = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
};
