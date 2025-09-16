import React from 'react';
import { useNavigate } from 'react-router-dom';

const CartDrawer = ({ cartItems, onClose, onRemove }) => {
    const navigate = useNavigate();
    const total = cartItems.reduce((sum, item) => sum + parseFloat(item.price), 0);

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            alert("Your cart is empty.");
            return;
        }
        navigate('/checkout', { state: { order: cartItems, total } });
    };

    return (
        <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 overflow-y-auto transition-transform duration-300 ease-in-out transform translate-x-0 animate-slideIn">
            {/* Header */}
            <div className="sticky top-0 bg-white z-10 flex justify-between items-center p-4 border-b border-gray-200">
                {/* Glowing Cart Icon with Badge */}
                <div className="relative">
                    <span className="text-xl font-bold text-pink-700 flex items-center gap-2">
                        <span className="cart-glow">🛒</span>
                        <span>Your Cart</span>
                    </span>
                    {cartItems.length > 0 && (
                        <span className="absolute -top-2 -right-3 bg-gradient-to-tr from-orange-400 to-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                            {cartItems.length}
                        </span>
                    )}
                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-black text-xl transition duration-200"
                    aria-label="Close Cart"
                >
                    ✕
                </button>
            </div>

            {/* Cart Content */}
            <div className="p-4 space-y-5">
                {cartItems.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-gray-500 text-sm">Your cart is empty.</p>
                        <p className="text-xs text-gray-400 mt-2">Add some medications to proceed</p>
                    </div>
                ) : (
                    cartItems.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 bg-pink-50 p-3 rounded-xl shadow-sm hover:shadow-md transition duration-200"
                        >
                            <img
                                src={item.image || 'https://picsum.photos/100/100?text=No+Image'}
                                alt={item.name || "Product"}
                                className="w-16 h-16 object-cover rounded-lg border border-pink-200"
                            />
                            <div className="flex-1 min-w-0">
                                <h4 className="text-pink-800 font-semibold truncate">{item.name}</h4>
                                <p className="text-gray-600 text-sm">Rs. {parseFloat(item.price).toFixed(2)}</p>

                                {/* Optional: Show extra fields if they exist */}
                                {item.selectedColor && (
                                    <p className="text-xs text-gray-500 mt-1">
                                        Color:{" "}
                                        <span
                                            className="inline-block w-3 h-3 rounded-full border mr-1"
                                            style={{ backgroundColor: item.selectedColor }}
                                        ></span>{" "}
                                        {item.selectedColor}
                                    </p>
                                )}

                                {item.selectedSize && (
                                    <p className="text-xs text-gray-500">
                                        Size: {item.selectedSize}
                                    </p>
                                )}

                                {item.selectedMaterial && (
                                    <p className="text-xs text-gray-500">
                                        Material: {item.selectedMaterial}
                                    </p>
                                )}
                            </div>

                            {/* Remove Button */}
                            <button
                                onClick={() => onRemove(index)}
                                className="text-red-500 hover:text-red-700 transition"
                                title="Remove item"
                            >
                                🗑️
                            </button>
                        </div>
                    ))
                )}

                {/* Total + Checkout */}
                {cartItems.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-gray-200 text-right animate-fadeIn">
                        <p className="font-semibold text-lg text-pink-700">Total: Rs. {total.toFixed(2)}</p>
                        <button
                            onClick={handleCheckout}
                            className="mt-4 w-full bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-medium py-2 px-4 rounded-xl transition duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                        >
                            Proceed to Checkout 💊
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartDrawer;