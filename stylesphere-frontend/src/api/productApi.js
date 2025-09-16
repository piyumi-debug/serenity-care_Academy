import axios from "axios";

const API_URL = "http://localhost:8080/api/medications";

export const getProducts = async () => {
    try {
        const res = await axios.get(API_URL);
        return res.data;
    } catch (err) {
        console.error("Error fetching products", err.message);
        return [];
    }
};

export const addProduct = async (product) => {
    try {
        const res = await axios.post(API_URL, product);
        return res.data;
    } catch (err) {
        console.error("❌ Failed to add medication", err.message);        throw err;
    }
};

export const updateProduct = async (id, product) => {
    try {
        const res = await axios.put(`${API_URL}/${id}`, product);
        return res.data;
    } catch (err) {
        console.error("❌ Failed to update medication", err.message);        throw err;
    }
};

export const deleteProduct = async (id) => {
    try {
        await axios.delete(`${API_URL}/${id}`);
    } catch (err) {
        console.error("Error deleting product", err.response?.data || err.message);
        throw err;
    }
};

// Save order to backend
export const placeOrder = async (order) => {
    try {
        const res = await axios.post(`${API_URL}/orders`, order);
        return res.data;
    } catch (err) {
        console.error("❌ Failed to delete medication", err.message);        return null;
    }
};