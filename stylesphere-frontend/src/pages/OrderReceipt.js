import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import React, { useRef } from 'react';

const OrderReceipt = ({ order, orderId, total }) => {
    const receiptRef = useRef();

    const downloadPDF = () => {
        const input = receiptRef.current;
        html2canvas(input).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF();
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Order_${orderId}.pdf`);
        });
    };

    return (
        <div ref={receiptRef} className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold text-green-600 mb-2">✅ Order Placed!</h3>
            <p>Order ID: <strong>{orderId}</strong></p>
            <ul className="mt-2 divide-y divide-gray-300">
                {order.map((item, index) => (
                    <li key={index} className="py-1 flex justify-between">
                        <span>{item.name}</span>
                        <span>Rs. {parseFloat(item.price).toFixed(2)}</span>
                    </li>
                ))}
            </ul>
            <p className="text-lg font-semibold text-right mt-4">Total: Rs. {total.toFixed(2)}</p>

            <button
                onClick={downloadPDF}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow"
            >
                Download Receipt 📄
            </button>
        </div>
    );
};

export default OrderReceipt;
