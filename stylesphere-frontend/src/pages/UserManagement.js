// ✅ FILE: src/pages/UserManagement.jsx
import React, { useEffect, useState } from 'react';
import { getApprovedUsers, deleteApprovedUser } from '../api/userApi';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [sortOrder, setSortOrder] = useState("asc"); // default: ascending

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            const response = await getApprovedUsers();
            if (Array.isArray(response)) {
                setUsers(response);
            } else {
                setUsers([]);
                console.warn("Expected array, got:", typeof response);
            }
        } catch (error) {
            console.error('Failed to fetch approved users:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                console.log("Deleting user with ID:", id);
                await deleteApprovedUser(id);
                loadUsers();
            } catch (error) {
                alert("Failed to delete user.");
                console.error(error);
            }
        }
    };

    // 🔽 Sort users by name according to sortOrder
    const sortedUsers = [...users].sort((a, b) => {
        if (sortOrder === "asc") {
            return a.name.localeCompare(b.name);
        } else {
            return b.name.localeCompare(a.name);
        }
    });

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-pink-600">👥 Approved Users</h2>

                    {/* 🔽 Sort Toggle */}
                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none"
                    >
                        <option value="asc">Sort A → Z</option>
                        <option value="desc">Sort Z → A</option>
                    </select>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-600">
                        <thead className="bg-green-100 text-green-900 text-xs uppercase">
                        <tr>
                            <th className="px-4 py-2">Name</th>
                            <th className="px-4 py-2">Email</th>
                            <th className="px-4 py-2">Password</th>
                            <th className="px-4 py-2 text-right">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {sortedUsers.length > 0 ? (
                            sortedUsers.map(user => (
                                <tr key={user.id} className="border-b hover:bg-gray-50">
                                    <td className="px-4 py-2">{user.name}</td>
                                    <td className="px-4 py-2">{user.email}</td>
                                    <td className="px-4 py-2">{user.password}</td>
                                    <td className="px-4 py-2 text-right">
                                        <button
                                            onClick={() => handleDelete(user.id)}
                                            className="text-red-600 hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="text-center py-6 text-gray-500">
                                    No approved users found.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
