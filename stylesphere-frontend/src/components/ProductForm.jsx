// src/components/ProductForm.jsx

import React, { useState, useEffect } from "react";
import {
    FaSave,
    FaTimes,
    FaTag,
} from "react-icons/fa";

const categories = ["Men", "Women", "Kids", "Accessories"];
const subcategories = {
    Men: ["Office Wear", "Casual Wear", "Sports Wear"],
    Women: ["Office Wear", "Casual Wear", "Evening Gown", "Ethnic Wear"],
    Kids: ["Casual", "Party Wear", "Winter Wear"],
    Accessories: ["Jewellery", "Bags", "Footwear", "Watches"],
};
const materials = [
    "Cotton",
    "Polyester",
    "Silk",
    "Denim",
    "Wool",
    "Leather",
    "Synthetic",
];
const colors = ["Red", "Blue", "Green", "Black", "White", "Yellow", "Pink"];
const sizes = ["S", "M", "L", "XL", "XXL", "XXXL"];

export default function ProductForm({ productToEdit, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        id: "",
        name: "",
        description: "",
        price: "",
        category: "",
        subcategory: "",
        material: "",
        colors: [],
        sizes: [],
        image: "",
        isSoldOut: false,
        tags: [],
    });

    // Initialize form if editing
    useEffect(() => {
        if (productToEdit) {
            setFormData({
                id: productToEdit.id || productToEdit._id || "",
                name: productToEdit.name || "",
                description: productToEdit.description || "",
                price: productToEdit.price || "",
                category: productToEdit.category || "",
                subcategory: productToEdit.subcategory || "",
                material: productToEdit.material || "",
                colors: Array.isArray(productToEdit.colors)
                    ? productToEdit.colors
                    : typeof productToEdit.colors === "string"
                        ? productToEdit.colors.split(",").map((c) => c.trim())
                        : [],
                sizes: Array.isArray(productToEdit.sizes)
                    ? productToEdit.sizes
                    : typeof productToEdit.sizes === "string"
                        ? productToEdit.sizes.split(",").map((s) => s.trim())
                        : [],
                image: productToEdit.image || "",
                isSoldOut: productToEdit.isSoldOut || false,
                tags: productToEdit.tags || [],
            });
        }
    }, [productToEdit]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleMultiSelectChange = (e, field) => {
        const selectedOptions = Array.from(e.target.selectedOptions, (option) => option.value);
        setFormData((prev) => ({ ...prev, [field]: selectedOptions }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-8 border border-pink-200">
            <h3 className="text-2xl font-bold text-pink-700 mb-4">
                {productToEdit ? "Edit Product" : "Add New Product"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                    <label className="block text-gray-700 mb-1">Product Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter product name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 mb-1">Price</label>
                    <input
                        type="number"
                        name="price"
                        placeholder="e.g. 99.99"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 mb-1">Description</label>
                    <textarea
                        name="description"
                        rows={3}
                        placeholder="Describe the product..."
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 mb-1">Image URL</label>
                    <input
                        type="text"
                        name="image"
                        placeholder="https://example.com/image.jpg "
                        value={formData.image}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                    <label className="block text-gray-700 mb-1">Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border border-pink-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                    >
                        <option value="">-- Select --</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700 mb-1">Subcategory</label>
                    <select
                        name="subcategory"
                        value={formData.subcategory}
                        onChange={handleChange}
                        disabled={!formData.category}
                        className={`w-full px-3 py-2 border rounded ${
                            formData.category
                                ? "border-pink-300 bg-white"
                                : "border-gray-300 bg-gray-100"
                        }`}
                    >
                        <option>-- Select --</option>
                        {subcategories[formData.category]?.map((sub) => (
                            <option key={sub} value={sub}>
                                {sub}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700 mb-1">Material</label>
                    <select
                        name="material"
                        value={formData.material}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border border-pink-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                    >
                        <option>-- Select --</option>
                        {materials.map((mat) => (
                            <option key={mat} value={mat}>
                                {mat}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700 mb-1">Tags (Optional)</label>
                    <input
                        type="text"
                        name="tags"
                        placeholder="e.g. New Arrival, Best Seller"
                        value={formData.tags.join(", ")}
                        onChange={(e) =>
                            setFormData((prev) => ({
                                ...prev,
                                tags: e.target.value
                                    .split(",")
                                    .map((t) => t.trim())
                                    .filter(Boolean),
                            }))
                        }
                        className="w-full px-3 py-2 border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                    <label className="block text-gray-700 mb-1">Colors</label>
                    <select
                        multiple
                        value={formData.colors}
                        onChange={(e) => handleMultiSelectChange(e, "colors")}
                        className="w-full px-3 py-2 border border-pink-300 rounded h-28 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    >
                        {colors.map((color) => (
                            <option key={color} value={color}>
                                {color}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700 mb-1">Sizes</label>
                    <select
                        multiple
                        value={formData.sizes}
                        onChange={(e) => handleMultiSelectChange(e, "sizes")}
                        className="w-full px-3 py-2 border border-pink-300 rounded h-28 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    >
                        {sizes.map((size) => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="mb-4 flex items-center">
                <label className="inline-flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        name="isSoldOut"
                        checked={formData.isSoldOut}
                        onChange={handleChange}
                        className="mr-2"
                    />
                    <span>Sold Out</span>
                </label>
            </div>

            <div className="flex justify-end gap-3 mt-6">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-5 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="px-5 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 flex items-center gap-2"
                >
                    <FaSave /> Save Product
                </button>
            </div>
        </form>
    );
}