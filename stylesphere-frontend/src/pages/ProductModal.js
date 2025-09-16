import React, { useState } from 'react';

const ProductModal = ({ product, onClose, onAddToCart }) => {
    const [quantity, setQuantity] = useState(1);
    const maxQuantity = product.stock ? Math.min(product.stock, 20) : 10;

    const handleAddToCart = () => {
        if (quantity > maxQuantity || quantity < 1) {
            alert(`Please select between 1 and ${maxQuantity}`);
            return;
        }
        onAddToCart({ ...product, quantity });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 relative animate-fadeIn transform transition-all duration-300 ease-in-out">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500 text-xl font-bold"
                    aria-label="Close modal"
                >
                    &times;
                </button>

                {/* Image Preview */}
                <div className="w-full h-64 rounded-lg overflow-hidden bg-gradient-to-br from-blue-50 to-green-50 mb-6 flex items-center justify-center shadow-inner border border-gray-200">
                    <img
                        src={product.image || 'https://picsum.photos/400/300?text=No+Image'}
                        alt={product.name || "Medication"}
                        className="object-contain h-full w-auto max-h-full max-w-full"
                    />
                </div>

                {/* Product Details */}
                <h2 className="text-2xl font-bold text-blue-700 mb-4">{product.name || "Unnamed Medication"}</h2>

                <div className="space-y-3 text-gray-700">
                    <p>
                        <strong className="text-blue-600">Description:</strong><br />
                        <span className="text-sm">{product.description || "—"}</span>
                    </p>

                    <p>
                        <strong className="text-blue-600">Manufacturer:</strong> {product.manufacturer || "—"}
                    </p>

                    <p>
                        <strong className="text-blue-600">Price:</strong> Rs. {parseFloat(product.price).toFixed(2)}
                    </p>

                    <p>
                        <strong className="text-blue-600">Category:</strong> {product.category || "Other"}
                    </p>

                    <p>
                        <strong className="text-blue-600">Expiry Date:</strong> {product.expiryDate || "—" }
                    </p>

                    <p>
                        <strong className="text-blue-600">Requires Prescription:</strong> {product.requiresPrescription ? "Yes" : "No"}
                    </p>

                    <p>
                        <strong className="text-blue-600">Stock Available:</strong> {product.stock || 0} units
                    </p>
                </div>

                {/* Quantity Selector */}
                <div className="mt-5 mb-6 flex items-center">
                    <label htmlFor="quantity" className="text-blue-700 mr-3"><strong>Quantity:</strong></label>
                    <input
                        id="quantity"
                        type="number"
                        min="1"
                        max={maxQuantity}
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value))}
                        className="border border-blue-300 rounded px-3 py-2 w-20 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <span className="ml-2 text-sm text-gray-500">Max: {maxQuantity}</span>
                </div>

                {/* Add to Cart Button */}
                <button
                    onClick={handleAddToCart}
                    className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
                >
                    <span>🛒</span>
                    <span>Add to Cart</span>
                    <span className="font-bold">Rs. {(product.price * quantity).toFixed(2)}</span>
                </button>

                {/* Footer Info */}
                <div className="mt-4 text-xs text-gray-400 text-center">
                    {product.requiresPrescription && (
                        <p className="italic text-yellow-600">⚠️ This medication requires a prescription.</p>
                    )}
                    <p className="mt-1">Product ID: {product.id || product._id || "N/A"}</p>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;