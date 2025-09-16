// src/api/medicationService.js
export const updateMedication = async (id, data) => {
        const response = await fetch(`/api/medications/${id}`, {
method: "PUT",
headers: {
        "Content-Type": "application/json",
        },
body: JSON.stringify(data),
    });

            if (!response.ok) {
        throw new Error("Failed to update medication");
    }

            return await response.json(); // Should return the updated document
};
