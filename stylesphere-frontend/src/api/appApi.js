export const getAppointments = async () => {
    const response = await fetch("/api/appointments");
    return await response.json();
};

export const updateAppointmentStatus = async (id, status) => {
    const response = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
    });
    return await response.json();
};
