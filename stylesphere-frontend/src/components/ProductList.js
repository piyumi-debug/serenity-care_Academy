import React, { useEffect, useState } from "react";
import { getProducts } from "../api/productService";

function ProductList() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.error("Error loading products:", error);
            }
        };
        load();
    }, []);

    return (
        <div>
            {products.map(p => (
                <div key={p.id}>
                    <h3>{p.name}</h3>
                    <p>{p.price}</p>
                </div>
            ))}
        </div>
    );
}

export default ProductList;
