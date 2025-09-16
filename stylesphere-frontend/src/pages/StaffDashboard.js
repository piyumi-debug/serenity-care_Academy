import React, { useEffect, useState } from 'react';
import {
    getProducts,
} from '../api/productApi';
import { FaStore, FaSignOutAlt, FaSearch, FaTag, FaDollyFlatbed } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const StaffDashboard = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Protect route
    useEffect(() => {
        const role = localStorage.getItem('userRole');
        if (role !== 'staff') {
            navigate('/');
        }
        loadProducts();
    }, []);

    const loadProducts = async () => {
        setLoading(true);
        try {
            const data = await getProducts(); // Ensure this returns all approved products
            const validData = Array.isArray(data) ? data : [];
            setProducts(validData);
            setFilteredProducts(validData);
        } catch (error) {
            console.error("Error loading products:", error);
            alert("Failed to load products.");
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        const term = e.target.value.toLowerCase();
        setSearchTerm(term);

        const filtered = products.filter(
            p =>
                p.name?.toLowerCase().includes(term) ||
                p.category?.toLowerCase().includes(term) ||
                p.material?.toLowerCase().includes(term)
        );
        setFilteredProducts(filtered);
    };

    const handleLogout = () => {
        if (window.confirm("Are you sure you want to logout?")) {
            localStorage.removeItem("userRole");
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-6">
            {/* Header */}
            <div className="bg-white shadow-lg rounded-xl p-6 mb-6 max-w-7xl mx-auto">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-pink-700 flex items-center gap-3">
                        <FaStore size={28} /> Staff Dashboard
                    </h1>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition"
                    >
                        <FaSignOutAlt />
                        Logout
                    </button>
                </div>

                <p className="mt-3 text-gray-600">Browse and search all approved products.</p>

                {/* Search Bar */}
                <div className="mt-4 relative max-w-xl mx-auto md:mx-0">
                    <FaSearch className="absolute left-3 top-3 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by name, category or material..."
                        value={searchTerm}
                        onChange={handleSearch}
                        className="w-full pl-10 pr-4 py-2 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                    />
                </div>
            </div>

            {/* Product Grid */}
            <div className="max-w-7xl mx-auto">
                {loading ? (
                    <div className="text-center py-10">
                        <div className="inline-block w-10 h-10 animate-spin rounded-full border-4 border-solid border-pink-600 border-t-transparent"></div>
                        <p className="mt-3 text-pink-700 font-semibold">Loading products...</p>
                    </div>
                ) : filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map((prod) => (
                            <div
                                key={prod.id || prod._id}
                                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200"
                            >
                                <div className="relative">
                                    {prod.image && (
                                        <img
                                            src={prod.image}
                                            alt={prod.name}
                                            className="w-full h-48 object-cover"
                                        />
                                    )}
                                    {prod.isSoldOut && (
                                        <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      SOLD OUT
                    </span>
                                    )}
                                    {prod.tags && prod.tags.includes("New Arrival") && (
                                        <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                      NEW
                    </span>
                                    )}
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-lg text-pink-700">{prod.name}</h3>
                                    <p className="text-sm text-gray-600 mt-1">
                                        <span className="font-medium">Category:</span> {prod.category || 'N/A'}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        <span className="font-medium">Subcategory:</span> {prod.subcategory || 'N/A'}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        <span className="font-medium">Material:</span> {prod.material || 'N/A'}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        <span className="font-medium">Colors:</span>{' '}
                                        {prod.colors?.join(', ') || 'N/A'}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        <span className="font-medium">Sizes:</span>{' '}
                                        {prod.sizes?.join(', ') || 'N/A'}
                                    </p>
                                    <p className="text-pink-600 font-semibold mt-2">${prod.price?.toFixed(2) || '0.00'}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 bg-white rounded-xl shadow-md max-w-7xl mx-auto">
                        <FaDollyFlatbed size={40} className="mx-auto text-gray-300" />
                        <p className="mt-2 text-gray-600 font-medium">No products found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StaffDashboard;