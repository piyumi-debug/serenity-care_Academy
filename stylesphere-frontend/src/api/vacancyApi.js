import axios from "axios";

const API_URL = "http://localhost:8080/api/vacancies"; // Update with your backend URL

export const getVacancies = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const addVacancy = async (vacancy) => {
    const response = await axios.post(API_URL, vacancy);
    return response.data;
};

export const deleteVacancy = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
};