// src/api/doctorApi.js
import axios from "axios";

const API_URL = "http://localhost:8080/api/doctor";

// ✅ Fetch all doctors
export const getDoctors = async () => {
    const response = await axios.get(`${API_URL}/all`);
    return response.data;
};

// ✅ Submit appointment (contact message)
export const submitContactMessage = async (formData) => {
    const payload = {
        name: formData.name,
        email: formData.email,
        doctor: formData.doctor,
        date: formData.date,
        message: formData.message || "No notes",
        subject: `Appointment with Dr. ${formData.doctor}`,
    };
    const response = await axios.post(`${API_URL}/contact`, payload);
    return response.data;
};

// ✅ Add new doctor
export const addDoctor = async (doctorData) => {
    try {
        const response = await axios.post(`${API_URL}/add`, doctorData);
        return response.data; // Must return data
    } catch (error) {
        console.error("❌ POST /add failed:", error.response?.data);
        throw error;
    }
};

// ✅ Update doctor
export const updateDoctor = async (id, doctorData) => {
    try {
        const response = await axios.put(`${API_URL}/update/${id}`, doctorData);
        return response.data;
    } catch (error) {
        console.error("❌ PUT /update failed:", error.response?.data);
        throw error;
    }
};

// ✅ Delete doctor
export const deleteDoctor = async (id) => {
    try {
        await axios.delete(`${API_URL}/delete/${id}`);
        return { success: true }; // Just confirm
    } catch (error) {
        console.error("❌ DELETE /delete failed:", error.response?.data);
        throw error;
    }
};

// ✅ Get all appointments (admin/staff)
export const getAppointments = async () => {
    const response = await axios.get(`${API_URL}/appointments`);
    return response.data;
};
