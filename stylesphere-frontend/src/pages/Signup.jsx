import React, { useState } from 'react';
import axios from 'axios';

const Signup = () => {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        age: '',
        gender: '',
        phone: '',
        address: '',
        diseases: '',
        bloodGroup: '',
    });

    const [msg, setMsg] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMsg('');
        setError('');

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            const res = await axios.post("http://localhost:8080/api/users/signup-request", {
                name: form.name,
                email: form.email,
                password: form.password,
                age: form.age,
                gender: form.gender,
                phone: form.phone,
                address: form.address,
                diseases: form.diseases,
                bloodGroup: form.bloodGroup,
            });

            setMsg("Signup request submitted. Await admin approval.");
            setForm({
                name: '',
                email: '',
                password: '',
                confirmPassword: '',
                age: '',
                gender: '',
                phone: '',
                address: '',
                diseases: '',
                bloodGroup: '',
            });

        } catch (err) {
            if (err.response && err.response.data) {
                setError(err.response.data.message || "Signup failed.");
            } else {
                setError("Server error occurred.");
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-100 via-blue-50 to-purple-100 px-4">
            <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-8">
                <h2 className="text-3xl font-bold text-center text-teal-700 mb-6">Patient Signup</h2>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Full Name</label>
                        <input type="text" name="name" value={form.name} onChange={handleChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-400" required />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Email</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-400" required />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Password</label>
                        <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-400" required />
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Confirm Password</label>
                        <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-400" required />
                    </div>

                    {/* Age */}
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Age</label>
                        <input type="number" name="age" value={form.age} onChange={handleChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-400" required />
                    </div>

                    {/* Gender */}
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Gender</label>
                        <select name="gender" value={form.gender} onChange={handleChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-400" required>
                            <option value="">Select</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Phone</label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-400" required />
                    </div>

                    {/* Blood Group */}
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Blood Group</label>
                        <input type="text" name="bloodGroup" value={form.bloodGroup} onChange={handleChange} placeholder="e.g., A+, B-, O+" className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-400" />
                    </div>

                    {/* Address */}
                    <div className="sm:col-span-2">
                        <label className="block text-sm text-gray-700 mb-1">Address</label>
                        <textarea name="address" value={form.address} onChange={handleChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-400" required />
                    </div>

                    {/* Diseases */}
                    <div className="sm:col-span-2">
                        <label className="block text-sm text-gray-700 mb-1">Pre-existing Diseases</label>
                        <textarea name="diseases" value={form.diseases} onChange={handleChange} placeholder="e.g., Diabetes, Hypertension" className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-400" />
                    </div>

                    {/* Submit Button */}
                    <div className="sm:col-span-2">
                        <button type="submit" className="w-full bg-teal-600 text-white py-2 rounded hover:bg-teal-700 transition duration-200">
                            Submit Signup Request
                        </button>
                    </div>
                </form>

                {msg && <p className="mt-4 text-green-600 text-center">{msg}</p>}
                {error && <p className="mt-4 text-red-600 text-center">{error}</p>}

                <p className="mt-6 text-center text-sm text-gray-500">
                    Already registered? <a href="/login" className="text-teal-600 hover:underline">Login here</a>
                </p>
            </div>
        </div>
    );
};

export default Signup;
