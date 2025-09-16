import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
            <img
                src={product.image || "https://via.placeholder.com/150"}
                alt={product.name}
                className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-2 font-semibold text-gray-800">{product.name}</h3>
            <p className="text-sm text-gray-600 mb-1">Rs. {parseFloat(product.price).toFixed(2)}</p>

            <button
                onClick={() => onAddToCart(product)}
                className="mt-2 bg-teal-600 text-white w-full py-2 rounded-lg hover:bg-teal-700 transition"
            >
                Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;
