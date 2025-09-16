import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/users';

export const getPendingUsers = async () => {
    console.log("Fetching pending users...");
    try {
        const response = await axios.get(`${BASE_URL}/pending`);
        console.log("Fetched pending users:", response.data);
        return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
        console.error('Failed to fetch pending users:', error.message);
        return [];
    }
};

export const approveUser = async (userId) => {
    console.log("Sending approve request for user:", userId);
    try {
        const response = await axios.post(`${BASE_URL}/approve/${userId}`);
        console.log("Approve response:", response.data);
        return response.data;
    } catch (error) {
        console.error(`Failed to approve user ${userId}:`, error.message);
        throw error;
    }
};

export const declineUser = async (userId) => {
    console.log("Declining user:", userId);
    try {
        const response = await axios.delete(`${BASE_URL}/decline/${userId}`);
        console.log("Decline response:", response.data);
        return response.data;
    } catch (error) {
        console.error(`Failed to decline user ${userId}:`, error.message);
        throw error;
    }
};

export const getApprovedUsers = async () => {
    console.log("Fetching approved users...");
    try {
        const response = await axios.get(`${BASE_URL}/approved`);
        console.log("Fetched approved users:", response.data);
        return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
        console.error('Failed to fetch approved users:', error.message);
        return [];
    }
};

export const deleteApprovedUser = async (userId) => {
    console.log("Deleting approved user:", userId);
    try {
        const response = await axios.delete(`${BASE_URL}/approved/${userId}`);
        console.log("Delete response:", response.data);
        return response.data;
    } catch (error) {
        console.error(`Failed to delete approved user ${userId}:`, error.message);
        throw error;
    }
};