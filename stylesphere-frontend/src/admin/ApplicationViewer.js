import React, { useEffect, useState } from "react";
import { fetchApplications } from "../../api/applicationApi";

const ApplicationViewer = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadApplications = async () => {
            try {
                const data = await fetchApplications();
                setApplications(data);
            } catch (err) {
                setError("Failed to load applications");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadApplications();
    }, []);

    if (loading) return <p>Loading applications...</p>;
    if (error) return <p>{error}</p>;

    if (!applications.length) return <p>No applications found.</p>;

    return (
        <div>
            {applications.map((app) => (
                <div key={app.id}>
                    <h3>{app.fullName}</h3>
                    <p>{app.email}</p>
                    {/* render other fields */}
                </div>
            ))}
        </div>
    );
};

export default ApplicationViewer;
