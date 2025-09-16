import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { placeOrder } from '../api/orderApi';

const CheckoutPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { order, total } = location.state || { order: [], total: 0 };

    const [form, setForm] = useState({
        patientName: '',
        guardianName: '',
        email: '',
        phone: '',
        address: '',
        postalCode: '',
        deliveryNotes: '',
        deliveryDate: '',
    });

    const [showReceipt, setShowReceipt] = useState(false);
    const [placedOrder, setPlacedOrder] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        const { patientName, guardianName, email, phone, address, postalCode, deliveryDate } = form;

        if (!patientName || !guardianName || !email || !phone || !address || !postalCode || !deliveryDate) {
            alert("Please fill in all required fields.");
            return;
        }

        if (!order || order.length === 0) {
            alert("Cart is empty.");
            navigate("/pharmacy");
            return;
        }

        const orderData = {
            items: order.map(item => ({
                productId: item._id || item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),
            total: total,
            patientName: form.patientName,
            guardianName: form.guardianName,
            email: form.email,
            phone: form.phone,
            address: form.address,
            postalCode: form.postalCode,
            deliveryNotes: form.deliveryNotes,
            deliveryDate: form.deliveryDate,
            userId: localStorage.getItem("userId") || "anonymous",
            status: "Processing"
        };


        placeOrder(orderData)
            .then((res) => {
                alert("Your order has been submitted securely.");
                setPlacedOrder({ ...orderData, id: res.id || new Date().getTime() });
                setShowReceipt(true);
            })
            .catch((err) => {
                console.error("Order failed:", err.message);
                alert("Something went wrong. Please check console.");
            });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f0fdf4] via-[#e0f2fe] to-[#fdf4ff] p-4 sm:p-6">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 sm:p-8 space-y-8">

                <h2 className="text-2xl sm:text-3xl font-semibold text-center text-teal-700">
                    🧾 Secure Checkout for Mental Health Supplies
                </h2>

                {/* Patient & Delivery Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    {[
                        { label: "Patient's Full Name", name: 'patientName' },
                        { label: "Guardian's Name", name: 'guardianName' },
                        { label: 'Email Address', name: 'email', type: 'email' },
                        { label: 'Phone Number', name: 'phone', type: 'tel' },
                        { label: 'Postal Code', name: 'postalCode' },
                        { label: 'Preferred Delivery Date', name: 'deliveryDate', type: 'date' },
                    ].map((field) => (
                        <div key={field.name} className="relative">
                            <input
                                type={field.type || 'text'}
                                name={field.name}
                                value={form[field.name]}
                                onChange={handleChange}
                                className="peer border border-gray-300 rounded-md w-full p-2.5 placeholder-transparent focus:outline-none focus:border-teal-500"
                                placeholder={field.label}
                                required
                            />
                            <label
                                htmlFor={field.name}
                                className="absolute left-3 -top-2.5 text-sm text-gray-600 bg-white px-1 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-teal-600"
                            >
                                {field.label}
                            </label>
                        </div>
                    ))}

                    <div className="sm:col-span-2 relative">
                        <textarea
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            placeholder="Delivery Address"
                            className="peer border border-gray-300 rounded-md w-full p-2.5 h-20 resize-none placeholder-transparent focus:outline-none focus:border-teal-500"
                            required
                        />
                        <label
                            htmlFor="address"
                            className="absolute left-3 -top-2.5 text-sm text-gray-600 bg-white px-1 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-teal-600"
                        >
                            Delivery Address
                        </label>
                    </div>

                    <div className="sm:col-span-2 relative">
                        <textarea
                            name="deliveryNotes"
                            value={form.deliveryNotes}
                            onChange={handleChange}
                            placeholder="Special delivery instructions"
                            className="peer border border-gray-200 rounded-md w-full p-2.5 h-16 resize-none focus:outline-none focus:border-violet-400"
                        />
                        <label
                            htmlFor="deliveryNotes"
                            className="absolute left-3 -top-2.5 text-sm text-gray-600 bg-white px-1 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-violet-600"
                        >
                            Delivery Notes (optional)
                        </label>
                    </div>
                </div>

                {/* Submit Button */}
                <div className="border-t pt-4 text-right">
                    <p className="text-lg font-semibold text-teal-900 mb-3">Total: Rs. {total.toFixed(2)}</p>
                    <button
                        onClick={handleSubmit}
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2.5 rounded-lg text-base font-medium shadow-sm transition duration-300"
                    >
                        Confirm & Place Order
                    </button>
                </div>
            </div>

            {/* Receipt Display */}
            {showReceipt && placedOrder && (
                <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-xl mt-10 p-6 print:p-0 print:shadow-none print:bg-white print:max-w-full">
                    <h3 className="text-2xl font-bold text-center text-teal-800 mb-4">🧾 Order Receipt</h3>

                    <div className="space-y-2 text-gray-700 text-sm print:text-base">
                        <p><strong>Order ID:</strong> {placedOrder.id}</p>
                        <p><strong>Patient:</strong> {placedOrder.patientName}</p>
                        <p><strong>Guardian:</strong> {placedOrder.guardianName}</p>
                        <p><strong>Email:</strong> {placedOrder.email}</p>
                        <p><strong>Phone:</strong> {placedOrder.phone}</p>
                        <p><strong>Address:</strong> {placedOrder.address}, {placedOrder.postalCode}</p>
                        <p><strong>Delivery Date:</strong> {placedOrder.deliveryDate}</p>
                        <p><strong>Notes:</strong> {placedOrder.deliveryNotes || 'N/A'}</p>
                    </div>

                    <div className="mt-4">
                        <h4 className="font-semibold text-lg text-teal-700">🧪 Medications Ordered:</h4>
                        <ul className="list-disc list-inside text-gray-800 mt-2">
                            {placedOrder.items.map((item, index) => (
                                <li key={index}>{item.name} × {item.quantity} (Rs. {item.price})</li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-4 text-right font-semibold text-teal-900">
                        Total Amount: Rs. {placedOrder.total.toFixed(2)}
                    </div>

                    <div className="mt-6 flex justify-between">
                        <button
                            onClick={() => window.print()}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md transition"
                        >
                            🖨️ Print Receipt
                        </button>

                        <button
                            onClick={() => navigate("/pharmacy")}
                            className="bg-gray-300 hover:bg-gray-400 text-black py-2 px-4 rounded-md"
                        >
                            Back to Pharmacy
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CheckoutPage;
