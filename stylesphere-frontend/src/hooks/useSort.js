// src/hooks/useSort.js
import { useState } from "react";

export const useSort = (items, defaultField = "name", defaultDirection = "asc") => {
    const [sortConfig, setSortConfig] = useState({
        field: defaultField,
        direction: defaultDirection,
    });

    const sortedItems = items ? [...items].sort((a, b) => {
        let aValue = a[sortConfig.field];
        let bValue = b[sortConfig.field];

        // Handle dates
        if (
            sortConfig.field === "date" ||
            sortConfig.field === "appliedDate" ||
            sortConfig.field === "expiryDate" ||
            sortConfig.field === "createdAt"
        ) {
            aValue = new Date(aValue);
            bValue = new Date(bValue);
        }

        // Handle numbers
        if (
            sortConfig.field === "price" ||
            sortConfig.field === "stock" ||
            sortConfig.field === "total"
        ) {
            aValue = parseFloat(aValue) || 0;
            bValue = parseFloat(bValue) || 0;
        }

        // Handle strings (case-insensitive)
        if (typeof aValue === "string" && typeof bValue === "string") {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }

        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
    }) : [];

    const handleSort = (field) => {
        setSortConfig((prev) => ({
            field,
            direction: prev.field === field ? (prev.direction === "asc" ? "desc" : "asc") : "asc",
        }));
    };

    return {
        sortedItems,
        sortConfig,
        handleSort,
    };
};