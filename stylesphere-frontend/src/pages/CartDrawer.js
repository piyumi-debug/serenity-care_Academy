import React from 'react';

const Cart = ({ cartItems }) => {
    const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

    return (
        <div className="fixed bottom-0 right-0 m-6 w-80 bg-white rounded-lg shadow-lg p-4">
            <h2 className="text-xl font-bold text-pink-700 mb-4">Your Cart</h2>
            {cartItems.length === 0 ? (
                <p className="text-gray-600">Your cart is empty.</p>
            ) : (
                <ul>
                    {cartItems.map((item, index) => (
                        <li key={index} className="flex justify-between mb-2">
                            <span>{item.name}</span>
                            <span>Rs. {parseFloat(item.price).toFixed(2)}</span>
                        </li>
                    ))}
                </ul>
            )}
            <div className="mt-4 border-t pt-2">
                <p className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>Rs. {totalPrice.toFixed(2)}</span>
                </p>
            </div>
        </div>
    );
};

export default Cart;
