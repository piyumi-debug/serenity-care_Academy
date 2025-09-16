import React from 'react';
import CasualSummerDress from '../images/CasualSummerDress.jpg';
import MensPoloShirt from '../images/MensPoloShirt.jpg';
import KidsFunHoodie from '../images/KidsFunHoodie.jpg';
import StylishHandbag from '../images/StylishHandbag.jpg';

const products = [
    { name: 'Casual Summer Dress', price: 'RS.2199.99', image: CasualSummerDress },
    { name: 'Men’s Polo Shirt', price: 'RS.2399.99', image: MensPoloShirt },
    { name: 'Kids’ Fun Hoodie', price: 'RS.1990', image: KidsFunHoodie },
    { name: 'Stylish Handbag', price: 'RS.3750', image: StylishHandbag },
];

function TrendingProducts() {
    return (
        <section className="py-10 px-4 text-center bg-gray-50">
            <h2 className="text-2xl font-bold mb-6">Trending Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {products.map((prod, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
                        <img src={prod.image} alt={prod.name} className="w-full h-40 object-cover rounded-md mb-2" />
                        <p className="font-medium">{prod.name}</p>
                        <p className="text-pink-600 font-bold">{prod.price}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default TrendingProducts;
