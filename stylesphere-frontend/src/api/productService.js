const API_BASE = "http://localhost:8080/api/products";

export const getProducts = async () => {
    const response = await fetch(API_BASE);
    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }
    return response.json();
};
