import React, { useState } from 'react';
import axios from 'axios';

const SignupRequestPage = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '' });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/users/signup-request', form);
            alert('Signup request sent! Await admin approval. 🙏');
            setForm({ name: '', email: '', password: '' });
        } catch (err) {
            console.error(err);
            alert('Error sending request.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-pink-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4 text-pink-600">Request Signup</h2>
                <input type="text" name="name" placeholder="Name" required value={form.name} onChange={handleChange} className="mb-4 p-2 w-full border rounded" />
                <input type="email" name="email" placeholder="Email" required value={form.email} onChange={handleChange} className="mb-4 p-2 w-full border rounded" />
                <input type="password" name="password" placeholder="Password" required value={form.password} onChange={handleChange} className="mb-4 p-2 w-full border rounded" />
                <button type="submit" className="w-full bg-pink-500 text-white py-2 rounded hover:bg-pink-600">Submit Request</button>
            </form>
        </div>
    );
};

export default SignupRequestPage;