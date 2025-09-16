import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductModal from './ProductModal';
import CartDrawer from './CartDrawer';
import Header from '../components/Header';
import './Pharmacy.css';

const Pharmacy = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);
    const [loading, setLoading] = useState(true);

    // Load products from backend
    useEffect(() => {
        axios.get('http://localhost:8080/api/medications')
            .then(res => {
                const processed = res.data.map(p => ({
                    ...p,
                    category: p.category || "Other",
                    manufacturer: p.manufacturer || "",
                    expiryDate: p.expiryDate || "",
                    stock: p.stock || 0,
                }));
                setProducts(processed);
            })
            .catch(err => console.error("Error loading products:", err))
            .finally(() => setLoading(false));
    }, []);

    // Filter products by name or category
    const filteredProducts = products.filter(product =>
        product.name?.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (!categoryFilter || product.category?.toLowerCase() === categoryFilter.toLowerCase())
    );

    // Add to cart function
    const addToCart = (product) => {
        const newItem = {
            id: product._id || product.id,
            name: product.name || "Unnamed Product",
            price: parseFloat(product.price) || 0,
            quantity: 1,
            image: product.image || "",
            selectedColor: product.selectedColor || "",
            selectedSize: product.selectedSize || "",
            selectedMaterial: product.selectedMaterial || ""
        };
        setCart(prevItems => [...prevItems, newItem]);
    };


    // Remove from cart
    const removeFromCart = (index) => {
        setCart(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <>
            <Header />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-white p-6">
                <div className="max-w-7xl mx-auto">

                    {/* Page Title */}
                    <h1 className="text-4xl font-bold text-center text-teal-700 mb-6">🧠 SerenityCare Mental Wellness Pharmacy</h1>

                    {/* Search & Category Filter */}
                    <div className="flex flex-col md:flex-row justify-between gap-4 mb-6 bg-white p-4 rounded-xl shadow-lg border border-teal-200">
                        <input
                            type="text"
                            placeholder="Search medicines, vitamins, baby care, herbal..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full md:w-3/4 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-300"
                        />
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="w-full md:w-1/4 px-4 py-2 border border-gray-300 rounded-md bg-teal-50 text-teal-800 focus:outline-none"
                        >
                            <option value="">All Categories</option>
                            <option value="Mental Health">🧠 Mental Health</option>
                            <option value="Vitamins">💊 Vitamins</option>
                            <option value="Herbal">🌿 Herbal</option>
                            <option value="Pain Relief">🩹 Pain Relief</option>
                            <option value="Personal Care">🧼 Personal Care</option>
                            <option value="Baby Medicines">👶 Baby Medicines</option>
                            <option value="Prescription">℞ Prescription</option>
                            <option value="Other">📦 Other</option>
                        </select>
                    </div>

                    {/* Products Grid */}
                    {loading ? (
                        <div className="text-center text-teal-600 font-semibold">Loading medications...</div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {filteredProducts.length === 0 ? (
                                <div className="col-span-full text-center py-10 text-gray-500">
                                    No products found. Try another search or category.
                                </div>
                            ) : (
                                filteredProducts.map(product => (
                                    <div
                                        key={product._id || product.id || Math.random()}
                                        onClick={() => setSelectedProduct(product)}
                                        className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow border border-teal-100"
                                    >
                                        <img
                                            src={product.image || 'https://picsum.photos/400/300?text=No+Image'}
                                            alt={product.name || "Medicine"}
                                            className="w-full h-48 object-cover"
                                        />
                                        <div className="p-4">
                                            <h3 className="text-lg font-semibold text-teal-700">{product.name}</h3>
                                            <p className="text-sm text-teal-500 mt-1">{product.category || "Other"}</p>
                                            <p className="text-gray-600 mt-2">Rs. {parseFloat(product.price).toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                    {/* Modal – Show full product details */}
                    {selectedProduct && (
                        <ProductModal
                            product={selectedProduct}
                            onClose={() => setSelectedProduct(null)}
                            onAddToCart={addToCart}
                        />
                    )}

                    {/* Cart Button */}
                    <div className="fixed bottom-6 right-6 z-50">
                        <button
                            onClick={() => setShowCart(true)}
                            className="relative bg-white text-black rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:bg-gray-100 transition-transform duration-200 transform hover:scale-105"
                        >
                            🛒
                            {cart.length > 0 && (
                                <span className="absolute top-0 right-0 bg-teal-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-md">
                                    {cart.length}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Cart Drawer */}
                    {showCart && (
                        <CartDrawer
                            cartItems={cart}
                            onClose={() => setShowCart(false)}
                            onRemove={removeFromCart}
                        />
                    )}
                </div>
            </div>
        </>
    );
};

export default Pharmacy;