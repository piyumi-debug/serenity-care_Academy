import axios from "axios";

const API_URL = "http://localhost:8080/api/orders";

// Place new order
export const placeOrder = async (orderData) => {
    try {
        const res = await axios.post(API_URL, orderData);
        return res.data;
    } catch (err) {
        console.error("Failed to save order", err.message);
        throw err;
    }
};

// Fetch all orders
export const getOrders = async () => {
    try {
        const res = await axios.get(API_URL);
        return res.data;
    } catch (err) {
        console.error("Error fetching orders:", err.message);
        return [];
    }
};

// Delete order
export const deleteOrder = async (orderId) => {
    try {
        await axios.delete(`${API_URL}/${orderId}`);
    } catch (err) {
        console.error("Order deletion failed", err.message);
    }
};

// Update order status
// Update order status
export const updateOrderStatus = async (orderId, newStatus) => {
    const response = await fetch(`${API_URL}/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
    });
    if (!response.ok) {
        throw new Error('Failed to update order status');
    }
    return await response.json();
};

// Fetch orders — **DO NOT call setOrders here**, just return data
export const fetchOrders = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error('Failed to fetch orders');
    }
    return await response.json();

};
