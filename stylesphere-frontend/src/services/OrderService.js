// OrderService.js
import axios from "axios";

export const updateOrderStatus = async (id, status) => {
    return await axios.put(`http://localhost:8080/api/orders/${id}/status`, { status });
};
