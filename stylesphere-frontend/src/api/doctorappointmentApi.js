// src/api/doctorappointmentApi.js
import axios from "axios";

// ✅ Change this from /doctorappointment to /doctor
const API = "http://localhost:8080/api/doctor";

// ✅ This will now work because /api/doctor/all exists
export const getDoctors = async () => {
    const response = await axios.get(`${API}/all`);
    return response.data;
};

// ✅ Book appointment
// Make sure your backend has POST /api/doctor/book
export const bookAppointment = async (formData) => {
    const response = await axios.post(`${API}/book`, formData);
    return response.data;
};

// ✅ Get all appointment requests (admin)
// Make sure your backend has GET /api/doctor/requests
export const getAppointmentRequests = async () => {
    const response = await axios.get(`${API}/requests`);
    return response.data;
};

// ✅ Update appointment status
// Make sure your backend has PUT /api/doctor/status/{id}
export const updateAppointmentStatus = async (id, status) => {
    const response = await axios.put(`${API}/status/${id}`, { status });
    return response.data;


};


//32