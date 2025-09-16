import axios from "axios";

const API_URL = "http://localhost:8080/api/contact";

export const getContact = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const submitContactMessage = async (formData) => {
    const response = await axios.post(API_URL, formData);
    return response.data;
};

export const markMessageAsRead = async (id) => {
    const response = await axios.put(`${API_URL}/${id}/read`);
    return response.data;
};
