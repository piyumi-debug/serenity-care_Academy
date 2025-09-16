import React from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const OrderReceipt = ({ order, orderId, total }) => {
    const date = new Date().toLocaleDateString();

    const generatePDF = () => {
        const input = document.getElementById('receipt');
        html2canvas(input).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = 210;
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Order_${orderId}.pdf`);
        });
    };

    return (
        <div className="text-center">
            <h3 className="text-xl font-bold text-green-700 mb-4">✅ Order Placed Successfully!</h3>
            <p className="mb-2">Order ID: <strong>{orderId}</strong></p>
            <p className="mb-6">Date: <strong>{date}</strong></p>

            <div id="receipt" className="bg-white p-6 rounded-lg shadow-inner max-w-md mx-auto">
                <h4 className="text-lg font-bold text-pink-700 mb-4">🧾 SerenityCare Pharmacy</h4>
                <ul className="divide-y divide-gray-200">
                    {order.map((item, idx) => (
                        <li key={idx} className="py-2">
                            <div className="flex justify-between">
                                <span>{item.name}</span>
                                <span>Rs. {parseFloat(item.price).toFixed(2)}</span>
                            </div>
                        </li>
                    ))}
                </ul>
                <div className="mt-4 pt-2 border-t border-gray-300 font-bold text-pink-700">
                    Total: Rs. {total.toFixed(2)}
                </div>
            </div>

            <button
                onClick={generatePDF}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg shadow"
            >
                Download Receipt 📄
            </button>
        </div>
    );
};

export default OrderReceipt;