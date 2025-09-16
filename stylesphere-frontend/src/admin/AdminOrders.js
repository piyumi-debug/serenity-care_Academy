import React from 'react';
import { FaTrash, FaEye } from 'react-icons/fa';

// Main Orders Table Component
const AdminOrders = ({
                         orders,
                         loading,
                         orderSearch,
                         setOrderSearch,
                         handleUpdateStatus,
                         handleDelete,
                         orderPage,
                         setOrderPage,
                         ordersPerPage
                     }) => {
    // Filter orders by search term
    const filteredOrders = orders.filter((o) =>
        o.patientName?.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.guardianName?.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.address?.toLowerCase().includes(orderSearch.toLowerCase())
    );

    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

    return (
        <div className="bg-white/90 p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-violet-700">🧾 Order Management</h2>

            {/* Search Input */}
            <input
                type="text"
                placeholder="Search orders by patient name, guardian or address..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                className="mb-4 px-3 py-2 border border-violet-300 rounded-lg w-full max-w-md"
            />

            {/* Loading State */}
            {loading ? (
                <p>Loading orders...</p>
            ) : (
                <>
                    {/* Orders Table */}
                    <table className="min-w-full bg-white rounded-lg overflow-hidden">
                        <thead className="bg-violet-100 text-violet-800 uppercase">
                        <tr>
                            <th className="px-4 py-3">Patient</th>
                            <th className="px-4 py-3">Guardian</th>
                            <th className="px-4 py-3">Email</th>
                            <th className="px-4 py-3">Phone</th>
                            <th className="px-4 py-3">Address</th>
                            {/* ✨ New Column */}
                            <th className="px-4 py-3">Ordered Items</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Date</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredOrders.length === 0 ? (
                            <tr>
                                <td colSpan="9" className="text-center py-6 text-gray-500">
                                    No orders found.
                                </td>
                            </tr>
                        ) : (
                            filteredOrders.map((order, index) => (
                                <tr key={index} className="hover:bg-violet-50 transition duration-150">
                                    <td className="px-4 py-2">{order.patientName || "—"}</td>
                                    <td className="px-4 py-2">{order.guardianName || "—"}</td>
                                    <td className="px-4 py-2">{order.email || "—"}</td>
                                    <td className="px-4 py-2">{order.phone || "—"}</td>
                                    <td className="px-4 py-2 truncate">{order.address}, {order.postalCode}</td>

                                    {/* ✨ Show Ordered Medications */}
                                    <td className="px-4 py-2">
                                        {order.items && Array.isArray(order.items) && order.items.length > 0 ? (
                                            <ul className="space-y-1">
                                                {order.items.map((item, idx) => (
                                                    <li key={idx} className="text-sm flex justify-between">
                                                        <span>{item.name}</span>
                                                        <span className="font-medium">×{item.quantity}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <span className="text-gray-400">—</span>
                                        )}
                                    </td>

                                    {/* Status Badge */}
                                    <td className="px-4 py-2">
                                        <StatusBadge
                                            status={order.status}
                                            onStatusChange={(newStatus) =>
                                                handleUpdateStatus(order._id || order.id, newStatus)
                                            }
                                        />
                                    </td>

                                    {/* Date */}
                                    <td className="px-4 py-2 text-gray-800">
                                        {new Date(order.date).toLocaleDateString()}
                                    </td>

                                    {/* Actions */}
                                    <td className="px-4 py-2 text-right space-x-2">
                                        <button
                                            onClick={() => alert(JSON.stringify(order, null, 2))}
                                            aria-label="View Order"
                                            className="text-indigo-600 hover:text-indigo-800 transition"
                                        >
                                            <FaEye />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(order._id || order.id)}
                                            aria-label="Delete Order"
                                            className="text-red-500 hover:text-red-700 transition"
                                        >
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>

                    {/* Pagination Controls */}
                    <div className="flex justify-center mt-4 gap-2 text-violet-700 text-sm font-medium">
                        <button
                            onClick={() => setOrderPage(Math.max(orderPage - 1, 1))}
                            disabled={orderPage === 1}
                            className="px-2 py-1 rounded hover:bg-indigo-100 disabled:text-gray-400"
                        >
                            ← Prev
                        </button>
                        <span className="px-3">
                            Page {orderPage} of {totalPages || 1}
                        </span>
                        <button
                            onClick={() => setOrderPage(Math.min(orderPage + 1, totalPages))}
                            disabled={orderPage === totalPages}
                            className="px-2 py-1 rounded hover:bg-indigo-100 disabled:text-gray-400"
                        >
                            Next →
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

// ✨ Styled Status Badge Component
const StatusBadge = ({ status, onStatusChange }) => {
    const [isEditing, setIsEditing] = React.useState(false);
    const [currentStatus, setCurrentStatus] = React.useState(status);

    const statusOptions = [
        { label: "Pending", color: "bg-yellow-100 text-yellow-800" },
        { label: "Processing", color: "bg-blue-100 text-blue-800" },
        { label: "Packed", color: "bg-purple-100 text-purple-800" },
        { label: "Shipped", color: "bg-teal-100 text-teal-800" },
        { label: "Delivered", color: "bg-green-100 text-green-800" },
        { label: "Cancelled", color: "bg-red-100 text-red-800" },
    ];

    const handleSelect = (e) => {
        const newStatus = e.target.value;
        setCurrentStatus(newStatus);
        onStatusChange(newStatus);
        setIsEditing(false);
    };

    const badgeStyle = statusOptions.find(
        (option) => option.label === currentStatus
    ) || { label: currentStatus, color: "bg-gray-100 text-gray-800" };

    return isEditing ? (
        <select
            defaultValue={currentStatus}
            onBlur={handleSelect}
            autoFocus
            className="border border-indigo-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-indigo-700 font-medium"
        >
            {statusOptions.map((s) => (
                <option key={s.label} value={s.label}>
                    {s.label}
                </option>
            ))}
        </select>
    ) : (
        <span
            onClick={() => setIsEditing(true)}
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${badgeStyle.color}`}
        >
            {badgeStyle.label}
        </span>
    );
};

export default AdminOrders;