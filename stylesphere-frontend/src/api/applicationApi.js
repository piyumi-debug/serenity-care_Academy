import axios from 'axios';

const API_URL = "http://localhost:8080/api/applications";

export const submitApplication = async (formData) => {
    try {
        const response = await axios.post(API_URL, formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        return response.data;
    } catch (error) {
        console.error("API submitApplication error:", error);
        throw error;
    }
};

// ✅ Add this function to fetch applications
export const fetchApplications = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("API fetchApplications error:", error);
        throw error;
    }
};
