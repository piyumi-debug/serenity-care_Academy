import React, { useState } from 'react';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import axios from "axios";
import { Link, useNavigate } from 'react-router-dom';
import Header from "../components/Header";

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:8080/api/users/login", {
                email,
                password,
            });

            const role = response.data;
            localStorage.setItem('userRole', role);

            if (role === "admin") {
                alert("Admin Login successful! 🎉");
                navigate('/admin-dashboard');
            } else if (role === "staff") {
                alert(" Login successful! ✅");
                navigate('/staff-dashboard');
            } else {
                alert("Unknown role returned.");
            }
        } catch (error) {
            if (error.response) {
                alert(error.response.data);
            } else {
                alert("Something went wrong. Try again.");
            }
        }
    };

    return (
        <>
            <Header />
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-100">
                <form onSubmit={handleSubmit} className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md border border-gray-200">
                    <h2 className="text-3xl font-bold mb-6 text-center text-teal-600">🌿 Welcome to SerenityCare</h2>
                    <div className="flex items-center bg-gray-100 p-3 rounded-lg mb-4">
                        <FaEnvelope className="text-teal-400 mr-3"/>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            required
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-500"
                        />

                    </div>
                    <div className="flex items-center bg-gray-100 p-3 rounded-lg mb-4">
                        <FaLock className="text-teal-400 mr-3"/>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            required
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-500"
                        />

                    </div>
                    <button type="submit"
                            className="w-full bg-teal-500 text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition duration-200 shadow-md">
                        🧘 Login
                    </button>
                    <p className="text-sm text-gray-600 text-center mt-4">
                        Don’t have an account?
                        <Link to="/signup" className="text-teal-600 font-medium hover:underline ml-1">Sign up</Link>
                    </p>
                </form>
            </div>
        </>
    );
};

export default Login;
