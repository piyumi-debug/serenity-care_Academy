import React, { useState, useEffect } from "react";
import ManageHealthTips from "./ManageHealthTips";
import { getHealthTips } from "../api/healthTipsApi";

const HealthTipsPage = () => {
    const [tips, setTips] = useState([]);

    useEffect(() => {
        const fetchTips = async () => {
            try {
                const data = await getHealthTips();
                setTips(data);
            } catch (err) {
                console.error("Failed to fetch health tips:", err);
            }
        };

        fetchTips();
    }, []);

    return <ManageHealthTips tips={tips} setTips={setTips} />;
};

export default HealthTipsPage;
