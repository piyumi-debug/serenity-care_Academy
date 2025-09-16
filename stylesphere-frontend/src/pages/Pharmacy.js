import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductModal from './ProductModal';
import CartDrawer from './CartDrawer';
import Header from '../components/Header';

const Pharmacy = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);

    useEffect(() => {
        axios.get('http://localhost:8080/api/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error("Error loading products:", err));
    }, []);

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (!categoryFilter || product.category === categoryFilter)
    );

    const addToCart = (product) => {
        setCart(prev => [...prev, product]);
    };

    const removeFromCart = (index) => {
        setCart(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <>
            <Header />
            <div className="min-h-screen bg-gradient-to-tr from-blue-100 to-white p-6 relative">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl font-extrabold text-blue-700 mb-6 text-center">🧴 SerenityCare Pharmacy</h1>

                    <div className="flex flex-col md:flex-row justify-between gap-4 mb-6 bg-white p-4 rounded-lg shadow">
                        <input
                            type="text"
                            placeholder="Search medicines, vitamins, care products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full md:w-2/5 px-4 py-2 border border-blue-300 rounded-md"
                        />
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="w-full md:w-1/5 px-4 py-2 border border-blue-300 rounded-md"
                        >
                            <option value="">All Categories</option>
                            <option value="Mental Health">Mental Health</option>
                            <option value="Vitamins">Vitamins</option>
                            <option value="Personal Care">Personal Care</option>
                            <option value="Prescription">Prescription</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map(product => (
                            <div key={product._id} onClick={() => setSelectedProduct(product)} className="cursor-pointer bg-white rounded-lg shadow hover:shadow-xl transition p-4">
                                <img src={product.image || 'https://via.placeholder.com/300x300?text=Medicine'} alt={product.name} className="w-full h-48 object-cover rounded-md" />
                                <h3 className="text-lg font-semibold text-blue-700 mt-3">{product.name}</h3>
                                <p className="text-gray-600">Rs. {parseFloat(product.price).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>

                    {selectedProduct && (
                        <ProductModal
                            product={selectedProduct}
                            onClose={() => setSelectedProduct(null)}
                            onAddToCart={addToCart}
                        />
                    )}

                    <button
                        onClick={() => setShowCart(true)}
                        className="fixed bottom-6 right-6 bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:bg-blue-700 text-xl"
                    >
                        🛒
                    </button>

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
