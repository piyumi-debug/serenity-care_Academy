import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminSignupRequests = () => {
    const [requests, setRequests] = useState([]);

    const fetchRequests = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/users/pending');
            setRequests(res.data);
        } catch (err) {
            console.error("Failed to load requests", err);
        }
    };

    const handleApprove = async (id) => {
        await axios.post(`http://localhost:8080/api/users/approve/${id}`);
        fetchRequests();
    };

    const handleDecline = async (id) => {
        await axios.delete(`http://localhost:8080/api/users/decline/${id}`);
        fetchRequests();
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    return (
        <div className="min-h-screen p-10 bg-pink-50">
            <h2 className="text-3xl font-bold mb-6 text-pink-600">📝 Signup Requests</h2>
            {requests.length === 0 ? (
                <p className="text-gray-500">No pending requests.</p>
            ) : (
                <div className="grid gap-4">
                    {requests.map((user) => (
                        <div key={user.id} className="bg-white p-6 rounded-lg shadow-md flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-semibold">{user.name}</h3>
                                <p className="text-gray-600">{user.email}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => handleApprove(user.id)} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">✅ Approve</button>
                                <button onClick={() => handleDecline(user.id)} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">❌ Decline</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminSignupRequests;
