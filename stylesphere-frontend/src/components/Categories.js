import React from 'react';
import men1 from '../images/men1.jpg';
import women1 from '../images/women1.jpg';
import kids1 from '../images/kids1.jpg';
import accesories1 from '../images/accesories1.jpg';

const categories = [
    { name: 'Men', image: men1 },
    { name: 'Women', image: women1 },
    { name: 'Kids', image: kids1 },
    { name: 'Accessories', image: accesories1 },
];

function Categories() {
    return (
        <section className="py-10 px-4 text-center">
            <h2 className="text-3xl font-bold mb-10">Shop by Category</h2>
            <div className="flex justify-center gap-8 flex-wrap">
                {categories.map((cat, index) => (
                    <div key={index} className="w-60 rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition">
                        <img src={cat.image} alt={cat.name} className="w-full h-72 object-cover" />
                        <p className="font-semibold text-lg">{cat.name}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Categories;
