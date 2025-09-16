import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/health-tips";

export const getHealthTips = async () => {
    const res = await axios.get(API_BASE_URL);
    return res.data;
};

export const addHealthTip = async (tip) => {
    console.log("Posting to:", API_BASE_URL); // optional debug
    const res = await axios.post(API_BASE_URL, tip); // ✅ correct
    return res.data;
};

export const deleteHealthTip = async (id) => {
    await axios.delete(`${API_BASE_URL}/${id}`);
};

export const updateHealthTip = async (id, tipData) => {
    const res = await axios.put(`${API_BASE_URL}/${id}`, tipData); // ✅ fixed
    return res.data;
};

