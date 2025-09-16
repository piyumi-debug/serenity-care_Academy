import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaRegLightbulb } from "react-icons/fa";
import { FaUserMd } from "react-icons/fa";
import { FaFileAlt } from "react-icons/fa";
// Components
import MedicationModal from "../components/MedicationModal";
import ManageArticles from "../components/ManageArticles";
import AdminOrders from "./AdminOrders";
import ManageVacancies from "../components/ManageVacancies";
import { getVacancies, addVacancy, deleteVacancy } from "../api/vacancyApi";
import ApplicationViewer from '../components/admin/ApplicationViewer';
// import ManageApplications from "../components/admin/ApplicationViewer";
import ManageApplications from "../components/ManageApplications";
import ManageHealthTips from "../components/ManageHealthTips";
import ContactPage from "../pages/ContactPage";
import DoctorChanneling from "../pages/DoctorChanneling";
import ManageDoctors from "../components/ManageDoctors";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminAppointments from "../pages/AdminAppointments";
// At the top of AdminDashboard.jsx
import { addProduct } from "../api/productApi";
import { getContact } from "../api/contactApi";
import { getAppointments } from "../api/appApi";
import ManageChanneling from "../components/ManageChanneling";
import ManageJobApplications from "../components/ManageApplications";
// API Functions
import { getArticles, addArticle, deleteArticle } from "../api/articleApi";
import { addHealthTip, deleteHealthTip } from "../api/healthTipsApi";
import { fetchApplications as getJobApplications } from "../api/applicationApi";
import { getProducts, updateProduct, deleteProduct, placeOrder, } from "../api/productApi";
import { getPendingUsers, approveUser, declineUser, getApprovedUsers, deleteApprovedUser, } from "../api/userApi";
import { getOrders, updateOrderStatus, placeOrder as saveOrder, deleteOrder, } from "../api/orderApi";
import { getHealthTips } from "../api/healthTipsApi";
// Icons
import { FaTrash, FaEdit, FaSignOutAlt, FaUserClock, FaPills, FaUsers, FaReceipt, FaHome, FaStar, FaNewspaper, FaBriefcase, FaSuitcase, FaEye, FaCheckCircle, FaClock } from "react-icons/fa";
import { Clock, Loader, CheckCircle, XCircle, } from "lucide-react";
import { useNavigate } from "react-router-dom";
import manageVacancies from "../components/ManageVacancies";
import { FaMessage, FaSuitcaseMedical, FaUserDoctor } from "react-icons/fa6";
import contact from "../pages/Contact";

// Import Sorting Hook and Component
import { useSort } from "../hooks/useSort";
import SortSelector from "../components/SortSelector";

export default function AdminDashboard() {
    // Medication State
    const [medications, setMedications] = useState([]);
    const [editingMedication, setEditingMedication] = useState(null);
    // User State
    const [pendingUsers, setPendingUsers] = useState([]);
    const [approvedUsers, setApprovedUsers] = useState([]);
    // Order State
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null); // For viewing order
    const [orderSearch, setOrderSearch] = useState("");
    const [orderPage, setOrderPage] = useState(1);
    const ordersPerPage = 5;
    // Loading States
    const [loadingMedications, setLoadingMedications] = useState(true);
    const [loadingUsers, setLoadingUsers] = useState(true);
    const [loadingApprovedUsers, setLoadingApprovedUsers] = useState(true);
    const [loadingOrders, setLoadingOrders] = useState(true);
    // Search & Pagination
    const [medicationSearch, setMedicationSearch] = useState("");
    const [medicationPage, setMedicationPage] = useState(1);
    const medicationsPerPage = 5;
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("success");
    const [pendingSearch, setPendingSearch] = useState("");
    const [pendingPage, setPendingPage] = useState(1);
    const pendingUsersPerPage = 5;
    const [approvedSearch, setApprovedSearch] = useState("");
    const [approvedPage, setApprovedPage] = useState(1);
    const approvedUsersPerPage = 5;
    const [recentActivities, setRecentActivities] = useState([]);
    const [articlesData, setArticlesData] = useState([]);
    const [articleSearch, setArticleSearch] = useState("");
    const [articlePage, setArticlePage] = useState(1);
    const articlesPerPage = 5;
    const [vacanciesData, setVacanciesData] = useState([]);
    const [vacancySearch, setVacancySearch] = useState("");
    const [vacancyPage, setVacancyPage] = useState(1);
    const vacancyPerPage = 5;
    const [jobapplicationsData, setJobApplicationsData] = useState([]);
    const [jobapplicationsSearch, setJobapplicationsSearch] = useState("");
    const [jobapplicationsPage, setJobapplicationsPage] = useState(1);
    const jobapplicationsPerPage = 5;
    const [tipsData, setTipsData] = useState([]);
    const [tips, setTips] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const [contactData, setContactData] = useState([]);
    const [contactSearch, setContactSearch] = useState("");
    const [contactPage, setContactPage] = useState(1);
    const contactPerPage = 5;
    const [unreadCount, setUnreadCount] = useState(0);

    // Calculate unread messages count
    useEffect(() => {
        if (Array.isArray(contactData)) {
            const unread = contactData.filter(msg => !msg.read).length;
            setUnreadCount(unread);
        }
    }, [contactData]);

    // Active Tab
    const [activeTab, setActiveTab] = useState("dashboard");
    const navigate = useNavigate();

    // Add this helper function above your component or in scope
    const statusColors = {
        Pending: "text-yellow-700",
        Processing: "text-blue-700",
        Delivered: "text-green-700",
        Cancelled: "text-red-700",
    };

    // Load Data on Mount
    useEffect(() => {
        loadMedications();
        loadPendingUsers();
        loadApprovedUsers();
        loadOrders();
        loadArticles();
        loadVacancies();
        loadJobApplications();
        loadTips();
        loadContact();
    }, []);

    // Update Recent Activities
    useEffect(() => {
        const activities = [];
        if (medications.length > 0) {
            activities.push(`${medications.length} medications available`);
        } else {
            activities.push("No medications found");
        }
        if (pendingUsers.length > 0) {
            activities.push(`${pendingUsers.length} pending user signup requests`);
        } else {
            activities.push("No pending users");
        }
        if (approvedUsers.length > 0) {
            activities.push(`${approvedUsers.length} approved users`);
        } else {
            activities.push("No approved users");
        }
        if (orders.length > 0) {
            activities.push(`${orders.length} recent orders`);
        } else {
            activities.push("No orders yet");
        }
        if (articlesData.length > 0) {
            activities.push(`${articlesData.length} articles available`);
        } else {
            activities.push("No articles found");
        }
        if (vacanciesData.length > 0) {
            activities.push(`${vacanciesData.length} job vacancies available`);
        } else {
            activities.push("No job vacancies found");
        }
        if (jobapplicationsData.length > 0) {
            activities.push(`${jobapplicationsData.length} job applications available`);
        } else {
            activities.push("No job applications found");
        }
        if (tips.length > 0) {
            activities.push(`${tips.length} health tips available`);
        } else {
            activities.push("No health tips found");
        }
        if (contactData.length > 0) {
            activities.push(`${contactData.length} contact tips available`);
        } else {
            activities.push("No contact found");
        }
        setRecentActivities(activities);
    }, [medications, pendingUsers, approvedUsers, orders, articlesData, vacanciesData, jobapplicationsData, tipsData, contactData]);

    // Load Medications
    const loadMedications = async () => {
        setLoadingMedications(true);
        try {
            const data = await getProducts();
            setMedications(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error loading medications:", error);
        } finally {
            setLoadingMedications(false);
        }
    };
    // Load Pending Users
    const loadPendingUsers = async () => {
        setLoadingUsers(true);
        try {
            const data = await getPendingUsers();
            setPendingUsers(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error loading pending users:", error);
        } finally {
            setLoadingUsers(false);
        }
    };
    // Load Approved Users
    const loadApprovedUsers = async () => {
        setLoadingApprovedUsers(true);
        try {
            const data = await getApprovedUsers();
            setApprovedUsers(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error loading approved users:", error);
        } finally {
            setLoadingApprovedUsers(false);
        }
    };
    // Load Orders
    const loadOrders = async () => {
        setLoadingOrders(true);
        try {
            const data = await getOrders();
            console.log("Received orders:", data);
            setOrders(data);
        } catch (error) {
            console.error("Error fetching orders:", error.message);
        } finally {
            setLoadingOrders(false);
        }
    };
    // Load Articles
    const loadArticles = async () => {
        try {
            const data = await getArticles(); // Make sure this API exists
            setArticlesData(data || []);
        } catch (err) {
            console.error("Failed to load articles", err);
        }
    };
    const [logoutMessage, setLogoutMessage] = useState(false);
    const [showLogoutBanner, setShowLogoutBanner] = useState(false);
    // Load Vacancies
    const loadVacancies = async () => {
        try {
            const data = await getVacancies();
            setVacanciesData(data || []);
        } catch (err) {
            console.error("Failed to load vacancies", err);
        }
    };
    // Load Applications
    const loadJobApplications = async () => {
        try {
            const data = await getJobApplications();
            setJobApplicationsData(data || []);
        } catch (err) {
            console.error("Failed to load Applications", err);
        }
    };
    // Load Tips
    const loadTips = async () => {
        try {
            const data = await getHealthTips();
            console.log("Loaded tips:", data);
            setTips(data || []);
        } catch (err) {
            console.error("❌ Failed to load health tips", err);
            setTips([]);
        }
    };
    // Load Contacts
    const loadContact = async () => {
        try {
            const data = await getContact();
            setContactData(data || []);
        } catch (err) {
            console.error("Failed to load Contacts", err);
        }
    };

    // Save Medication (Add or Update)
    const handleSaveMedication = async (medication) => {
        const cleanedMedication = {
            name: medication.name || "",
            description: medication.description || "",
            price: parseFloat(medication.price) || 0,
            stock: parseInt(medication.stock) || 0,
            category: medication.category || "Mental Health",
            manufacturer: medication.manufacturer || "",
            requiresPrescription: medication.requiresPrescription || false,
            image: medication.image || "",
            expiryDate: medication.expiryDate || ""
        };
        try {
            let updatedMedication;
            if (medication.id || medication._id) {
                // Update
                updatedMedication = await updateProduct(medication.id || medication._id, cleanedMedication);
                setMedications((prev) =>
                    prev.map((m) =>
                        m.id === updatedMedication.id || m._id === updatedMedication._id
                            ? updatedMedication
                            : m
                    )
                );
                setMessage("✏️ Medication updated successfully!");
                setMessageType("success");
            } else {
                // Add
                updatedMedication = await addProduct(cleanedMedication);
                setMedications((prev) => [updatedMedication, ...prev]);
                setMessage("✅ Medication added successfully!");
                setMessageType("success");
            }
            setEditingMedication(null); // Close modal
        } catch (err) {
            console.error("❌ Save failed", err.message);
            setMessage("❌ Failed to save medication.");
            setMessageType("error");
        }
    };

    // Delete Medication
    const handleDeleteMedication = async (id) => {
        if (window.confirm("Are you sure you want to delete this medication?")) {
            try {
                await deleteProduct(id);
                setMedications((prev) => prev.filter((m) => m.id !== id && m._id !== id));
                setMessage("🗑️ Medication deleted successfully.");
                setMessageType("success");
            } catch (err) {
                console.error("Delete failed", err.message);
                setMessage("❌ Failed to delete medication.");
                setMessageType("error");
            }
        }
    };

    // Approve User
    const handleApproveUser = async (user) => {
        const userId = user._id || user.id;
        if (!userId) return;
        try {
            await approveUser(userId);
            loadPendingUsers();
            loadApprovedUsers();
            // Show success message
            setMessage(`✅ ${user.name} has been approved!`);
            setMessageType("success");
        } catch (err) {
            console.error("Approval failed", err.message);
            setMessage("❌ Failed to approve user.");
            setMessageType("error");
        }
    };

    // Decline User
    const handleDeclineUser = async (user) => {
        const userId = user._id || user.id;
        if (!userId) return;
        try {
            await declineUser(userId);
            loadPendingUsers();
            // Show decline message
            setMessage(`🗑️ ${user.name} has been declined.`);
            setMessageType("success");
        } catch (err) {
            console.error("Decline failed", err.message);
            setMessage("❌ Failed to decline user.");
            setMessageType("error");
        }
    };

    // Delete Approved User
    const handleDeleteUser = async (user) => {
        const userId = user._id || user.id;
        if (!userId) return;
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                await deleteApprovedUser(userId);
                loadApprovedUsers();
            } catch (err) {
                console.error("Failed to delete user:", err.message);
            }
        }
    };

    // Delete Order
    const handleUpdateOrderStatus = async (orderId, newStatus) => {
        try {
            await axios.patch(`http://localhost:8080/api/orders/${orderId}`, {
                status: newStatus,
            });
            loadOrders(); // Refresh list
        } catch (err) {
            console.error("Failed to update order status", err.message);
        }
    };

    const handleDeleteOrder = async (orderId) => {
        if (!window.confirm("Are you sure you want to delete this order?")) return;
        try {
            await axios.delete(`http://localhost:8080/api/orders/${orderId}`);
            loadOrders(); // Refresh list
        } catch (err) {
            console.error("Order deletion failed", err.message);
        }
    };

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            console.log("Updating order", orderId, "to", newStatus);
            await updateOrderStatus(orderId, newStatus);
            toast.success("Order status updated successfully");
            // Refresh the orders list (if needed)
            const fetchOrders = async () => {
                try {
                    const data = await getOrders(); // From orderApi.js
                    setOrders(data);
                } catch (error) {
                    console.error("Error fetching orders:", error.message);
                }
            };
            // Update local state
            setOrders((prevOrders) =>
                prevOrders.map((order) =>
                    order._id === orderId ? { ...order, status: newStatus } : order
                )
            );
        } catch (error) {
            console.error("Error updating status:", error);
            toast.error("Failed to update order status");
        }
    };

    // Pagination Helper
    const paginate = (items, page, perPage) =>
        items.slice((page - 1) * perPage, page * perPage);

    // =========================
    // ✅ FILTERED LISTS (UNCHANGED)
    // =========================
    const filteredMedications = medications.filter((m) =>
        m.name?.toLowerCase().includes(medicationSearch.toLowerCase())
    );
    const totalMedicationPages = Math.ceil(filteredMedications.length / medicationsPerPage);

    const filteredPending = pendingUsers.filter((u) =>
        u.name?.toLowerCase().includes(pendingSearch.toLowerCase())
    );
    const totalPendingPages = Math.ceil(filteredPending.length / pendingUsersPerPage);

    const filteredApproved = approvedUsers.filter((u) =>
        u.name?.toLowerCase().includes(approvedSearch.toLowerCase())
    );
    const totalApprovedPages = Math.ceil(filteredApproved.length / approvedUsersPerPage);

    const filteredOrders = orders.filter((o) =>
        o.patientName?.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.guardianName?.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.address?.toLowerCase().includes(orderSearch.toLowerCase())
    );
    const totalOrderPages = Math.ceil(filteredOrders.length / ordersPerPage);

    const filteredArticles = articlesData.filter((a) =>
        a.title.toLowerCase().includes(articleSearch.toLowerCase())
    );
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);

    const filteredTips = tips.filter((tip) =>
        (tip.title || "").toLowerCase().includes((searchTerm || "").toLowerCase())
    );
    const totalHealthTips = Math.ceil(filteredTips.length / itemsPerPage);

    // =========================
    // ✅ NEW: USE SORT HOOK FOR EACH TAB (NO CHANGES TO ORIGINAL FILTERS!)
    // =========================
    const {
        sortedItems: sortedFilteredMedications,
        sortConfig: medicationSort,
        handleSort: handleMedicationSort
    } = useSort(filteredMedications, "name", "asc");

    const {
        sortedItems: sortedFilteredOrders,
        sortConfig: orderSort,
        handleSort: handleOrderSort
    } = useSort(filteredOrders, "date", "desc");

    const {
        sortedItems: sortedFilteredPending,
        sortConfig: pendingSort,
        handleSort: handlePendingSort
    } = useSort(filteredPending, "name", "asc");

    const {
        sortedItems: sortedFilteredApproved,
        sortConfig: approvedSort,
        handleSort: handleApprovedSort
    } = useSort(filteredApproved, "name", "asc");

    const {
        sortedItems: sortedFilteredArticles,
        sortConfig: articleSort,
        handleSort: handleArticleSort
    } = useSort(filteredArticles, "title", "asc");

    const {
        sortedItems: sortedFilteredVacancies,
        sortConfig: vacancySort,
        handleSort: handleVacancySort
    } = useSort(vacanciesData, "title", "asc");

    const {
        sortedItems: sortedFilteredJobApplications,
        sortConfig: jobAppSort,
        handleSort: handleJobAppSort
    } = useSort(jobapplicationsData, "appliedDate", "desc");

    const {
        sortedItems: sortedFilteredTips,
        sortConfig: tipSort,
        handleSort: handleTipSort
    } = useSort(filteredTips, "title", "asc");

    const {
        sortedItems: sortedFilteredContact,
        sortConfig: contactSort,
        handleSort: handleContactSort
    } = useSort(contactData, "createdAt", "desc");

    // =========================
    // ✅ RENDER COMPONENTS WITH SORTED DATA
    // =========================

    return (
        <div className="min-h-screen flex bg-gradient-to-br from-pink-50 to-purple-50">
            {/* Sidebar */}
            <aside className="w-64 bg-green-900 text-white p-6 shadow-xl flex flex-col justify-between">
                <nav>
                    <h2 className="text-2xl font-bold mb-8 tracking-wide">SerenityCare Admin</h2>
                    <ul className="space-y-4 text-md">
                        <li>
                            <button
                                onClick={() => setActiveTab("dashboard")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${
                                    activeTab === "dashboard" ? "font-bold underline" : ""
                                }`}
                            >
                                <FaHome /> Dashboard
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => setActiveTab("medications")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${
                                    activeTab === "medications" ? "font-bold underline" : ""
                                }`}
                            >
                                <FaPills /> Medications
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => setActiveTab("pending")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${
                                    activeTab === "pending" ? "font-bold underline" : ""
                                }`}
                            >
                                <FaUserClock /> Pending Users
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => setActiveTab("userManagement")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${
                                    activeTab === "userManagement" ? "font-bold underline" : ""
                                }`}
                            >
                                <FaUsers /> User Management
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => setActiveTab("orders")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${
                                    activeTab === "orders" ? "font-bold underline" : ""
                                }`}
                            >
                                <FaReceipt /> Orders
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => setActiveTab("articles")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${
                                    activeTab === "articles" ? "font-bold underline" : ""
                                }`}
                            >
                                <FaStar /> Articles
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => setActiveTab("vacancies")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${
                                    activeTab === "vacancies" ? "font-bold underline" : ""
                                }`}
                            >
                                <FaBriefcase /> Manage Vacancies
                            </button>
                        </li>
                        <button
                            onClick={() => setActiveTab("jobapplications")}
                            className={`flex items-center gap-2 w-full text-left hover:underline ${
                                activeTab === "jobapplications" ? "font-bold underline" : ""
                            }`}
                        >
                            <FaSuitcase /> Job Applications
                        </button>
                        <li>
                            <button
                                onClick={() => setActiveTab("healthTips")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${activeTab === "healthTips" ? "font-bold underline" : ""}`}
                            >
                                <FaRegLightbulb /> Health Tips
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => setActiveTab("contact")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${activeTab === "contact" ? "font-bold underline" : ""}`}
                            >
                                <FaMessage /> Contact Messages
                            </button>
                        </li>
                        {/* Doctor Management */}
                        <li>
                            <button
                                onClick={() => setActiveTab("manageDoctors")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${
                                    activeTab === "manageDoctors" ? "font-bold underline" : ""
                                }`}
                            >
                                <FaSuitcaseMedical /> Manage Doctors
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => setActiveTab("doctorChanneling")}
                                className={`flex items-center gap-2 w-full text-left hover:underline ${
                                    activeTab === "doctorChanneling" ? "font-bold underline" : ""
                                }`}
                            >
                                <FaUserDoctor /> Doctor Channeling
                            </button>
                        </li>
                    </ul>
                </nav>
                <div className="mt-auto">
                    {/* Logout Button */}
                    <div className="mt-auto p-4">
                        {showLogoutBanner ? (
                            <p className="bg-green-100 text-green-800 py-2 px-4 rounded-lg text-center font-semibold shadow">
                                ✅ You have been logged out successfully!
                            </p>
                        ) : (
                            <button
                                onClick={() => {
                                    localStorage.clear();
                                    sessionStorage.clear();
                                    setShowLogoutBanner(true); // Show the banner
                                    setTimeout(() => navigate("/"), 2000); // Redirect after 2 seconds
                                }}
                                className="w-full flex items-center justify-center gap-2 bg-white text-green-700 py-2 px-4 rounded hover:bg-pink-100 transition"
                            >
                                <FaSignOutAlt /> Logout
                            </button>
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-10 overflow-auto bg-gradient-to-br from-emerald-100 via-slate-800 to-slate-900">
                {/* 🔔 Global Message Banner - Shows in ALL tabs */}
                {message && (
                    <div className={`mb-6 p-3 rounded-md text-white text-center font-medium shadow-md ${
                        messageType === "success" ? "bg-green-500" : "bg-red-500"
                    }`}>
                        {message}
                    </div>
                )}

                {/* Dashboard Tab */}
                {activeTab === "dashboard" && (
                    <div className="bg-emerald-50/80 p-8 rounded-xl shadow-md text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl font-bold text-green-900 mb-4">Welcome, Admin 🎉</h1>
                        <p className="text-lg text-gray-600 mb-6">
                            You're logged into the <strong>SerenityCare Admin Panel</strong>.<br />
                            Use the sidebar to manage medications, users, and view requests.
                        </p>
                        <img
                            src="/images/admin1.jpg"
                            alt="Admin dashboard"
                            className="w-36 h-auto mx-auto mb-8 rounded-md"
                        />
                        {/* Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            <div
                                className="bg-blue-100 text-blue-700 rounded-xl p-4 shadow-md flex flex-col items-center">
                                <FaUserClock className="text-2xl mb-1" />
                                <h2 className="text-xl font-bold">{pendingUsers.length}</h2>
                                <p className="uppercase font-semibold mt-1">Pending Users</p>
                            </div>
                            <div
                                className="bg-green-100 text-green-800 rounded-xl p-4 shadow-md flex flex-col items-center">
                                <FaUsers className="text-2xl mb-1" />
                                <h2 className="text-xl font-bold">{approvedUsers.length}</h2>
                                <p className="uppercase font-semibold mt-1">Approved Users</p>
                            </div>
                            <div
                                className="bg-teal-100 text-teal-800 rounded-xl p-4 shadow-md flex flex-col items-center">
                                <FaReceipt className="text-2xl mb-1" />
                                <h2 className="text-xl font-bold">{orders.length}</h2>
                                <p className="uppercase font-semibold mt-1">Orders</p>
                            </div>
                            <div
                                className="bg-blue-100 text-blue-700 rounded-xl p-4 shadow-md flex flex-col items-center">
                                <FaRegLightbulb className="text-2xl mb-1" />
                                <h2 className="text-xl font-bold">{jobapplicationsData.length}</h2>
                                <p className="uppercase font-semibold mt-1">Job Applications</p>
                            </div>
                        </div>
                        {/* Unread Messages Card */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-purple-100 text-purple-800 rounded-xl p-4 shadow-md flex flex-col items-center">
                                <FaMessage className="text-2xl mb-1" />
                                <h2 className="text-xl font-bold">{unreadCount}</h2>
                                <p className="uppercase font-semibold mt-1">Unread Messages</p>
                            </div>
                            <div className="bg-yellow-100 text-yellow-800 rounded-xl p-4 shadow-md flex flex-col items-center">
                                <FaClock className="text-2xl mb-1" />
                                <h2 className="text-xl font-bold">
                                    {orders.filter(o => o.status === "Pending").length}
                                </h2>
                                <p className="uppercase font-semibold mt-1">Pending Orders</p>
                            </div>
                            <div className="bg-green-200 text-green-800 rounded-xl p-4 shadow-md flex flex-col items-center">
                                <FaCheckCircle className="text-2xl mb-1" />
                                <h2 className="text-xl font-bold">
                                    {orders.filter(o => ["Processing", "Delivered"].includes(o.status)).length}
                                </h2>
                                <p className="uppercase font-semibold mt-1">Processed Orders</p>
                            </div>
                        </div>
                        {/* Recent Activities */}
                        <div className="bg-pink-50 p-6 rounded-xl shadow-inner text-left max-w-xl mx-auto">
                            <h3 className="text-2xl font-semibold mb-4 text-pink-700">Recent Activities</h3>
                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                                {recentActivities.map((activity, index) => (
                                    <li key={index}>{activity}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}

                {activeTab === "medications" && (
                    <div className="bg-emerald-50/80 from-teal-50 via-white to-purple-50 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">
                            🌿 Medication Management
                        </h2>
                        <input
                            type="text"
                            placeholder="Search medications by name..."
                            value={medicationSearch}
                            onChange={(e) => {
                                setMedicationSearch(e.target.value);
                                setMedicationPage(1);
                            }}
                            className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />

                        {/* ✅ NEW: SORT SELECTOR FOR MEDICATIONS */}
                        <div className="flex items-center gap-4 mb-6">
                            <label className="text-sm font-medium text-gray-700">Sort by:</label>
                            <SortSelector
                                onSort={handleMedicationSort}
                                currentSort={medicationSort}
                                options={[
                                    { value: "name", label: "Name A-Z" },
                                    { value: "name", label: "Name Z-A" },
                                    { value: "price", label: "Price Low-High" },
                                    { value: "price", label: "Price High-Low" },
                                    { value: "stock", label: "Stock Low-High" },
                                    { value: "stock", label: "Stock High-Low" },
                                    { value: "expiryDate", label: "Expiry Oldest" },
                                    { value: "expiryDate", label: "Expiry Newest" },
                                ]}
                            />
                        </div>

                        <button
                            onClick={() => setEditingMedication({})}
                            className="mb-6 px-6 py-2 bg-gradient-to-r from-teal-500 to-purple-500 text-white rounded-xl hover:from-teal-600 hover:to-purple-600 transition shadow-md"
                        >
                            ➕ Add New Medication
                        </button>
                        {editingMedication && (
                            <MedicationModal
                                medication={editingMedication}
                                onSave={handleSaveMedication}
                                onClose={() => setEditingMedication(null)}
                            />
                        )}
                        {loadingMedications ? (
                            <p className="text-teal-600 font-medium">Loading medications...</p>
                        ) : (
                            <>
                                <table
                                    className="w-full text-left border-collapse border border-stone-300 rounded-xl overflow-hidden shadow">
                                    <thead className="bg-teal-100 text-teal-800 uppercase text-sm">
                                    <tr>
                                        <th className="p-2">Name</th>
                                        <th className="p-2">Description</th>
                                        <th className="p-2">Price</th>
                                        <th className="p-2">Manufacturer</th>
                                        <th className="p-2">Category</th>
                                        <th className="p-2">Prescription</th>
                                        <th className="p-2">Expiry Date</th>
                                        <th className="p-2">Stock</th>
                                        <th className="p-2">Actions</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {sortedFilteredMedications.length === 0 ? (
                                        <tr>
                                            <td colSpan="9" className="text-center py-6 text-gray-500">
                                                No medications found.
                                            </td>
                                        </tr>
                                    ) : (
                                        paginate(sortedFilteredMedications, medicationPage, medicationsPerPage).map((med) => (
                                            <tr
                                                key={med.id || med._id || "unknown"}
                                                className="even:bg-purple-50 hover:bg-purple-100 transition duration-200"
                                            >
                                                <td className="p-2">{med.name || "Unnamed"}</td>
                                                <td className="p-2 max-w-xs truncate">{med.description || "—"}</td>
                                                <td className="p-2">Rs. {parseFloat(med.price).toFixed(2)}</td>
                                                <td className="p-2">{med.manufacturer || "—"}</td>
                                                <td className="p-2">{med.category || "Mental Health"}</td>
                                                <td className="p-2">{med.requiresPrescription ? "Yes" : "No"}</td>
                                                <td className="p-2">{med.expiryDate || "—"}</td>
                                                <td className="p-2">{med.stock || 0}</td>
                                                <td className="p-2 text-right space-x-2">
                                                    <button
                                                        aria-label="Edit Medication"
                                                        onClick={() => setEditingMedication(med)}
                                                        className="text-indigo-500 hover:text-indigo-700"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        aria-label="Delete Medication"
                                                        onClick={() => handleDeleteMedication(med.id || med._id)}
                                                        className="text-rose-500 hover:text-rose-700"
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                    </tbody>
                                </table>
                                {/* Pagination */}
                                <div className="flex justify-center mt-6 gap-4 text-teal-600">
                                    <button
                                        onClick={() => setMedicationPage((prev) => Math.max(prev - 1, 1))}
                                        disabled={medicationPage === 1}
                                        className="disabled:text-gray-300"
                                    >
                                        ←
                                    </button>
                                    <span className="font-medium px-3">
            Page {medicationPage} of {totalMedicationPages}
          </span>
                                    <button
                                        onClick={() =>
                                            setMedicationPage((prev) => Math.min(prev + 1, totalMedicationPages))
                                        }
                                        disabled={medicationPage === totalMedicationPages}
                                        className="disabled:text-gray-300"
                                    >
                                        →
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {activeTab === "orders" && (
                    <div className="p-6 bg-indigo-50 rounded-xl shadow-md max-w-full overflow-x-auto">
                        <h2 className="text-2xl font-bold text-indigo-700 mb-5 flex items-center gap-2">
                            <span role="img" aria-label="box">📦</span> Manage Orders
                        </h2>
                        <input
                            type="text"
                            placeholder="Search by patient, guardian, email, address..."
                            value={orderSearch}
                            onChange={e => {
                                setOrderSearch(e.target.value);
                                setOrderPage(1);
                            }}
                            className="mb-5 w-full max-w-lg px-3 py-2 rounded border border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        />

                        {/* ✅ NEW: SORT SELECTOR FOR ORDERS */}
                        <div className="flex items-center gap-4 mb-6">
                            <label className="text-sm font-medium text-gray-700">Sort by:</label>
                            <SortSelector
                                onSort={handleOrderSort}
                                currentSort={orderSort}
                                options={[
                                    { value: "patientName", label: "Patient A-Z" },
                                    { value: "patientName", label: "Patient Z-A" },
                                    { value: "total", label: "Total Low-High" },
                                    { value: "total", label: "Total High-Low" },
                                    { value: "date", label: "Date Newest" },
                                    { value: "date", label: "Date Oldest" },
                                    { value: "status", label: "Status A-Z" },
                                ]}
                            />
                        </div>

                        <table
                            className="min-w-full border-collapse table-auto bg-white rounded-lg overflow-hidden shadow">
                            <thead className="bg-indigo-100 text-indigo-700 uppercase text-xs font-semibold">
                            <tr>
                                <th className="px-4 py-3 whitespace-nowrap text-left">Patient</th>
                                <th className="px-4 py-3 whitespace-nowrap text-left">Guardian</th>
                                <th className="px-4 py-3 whitespace-nowrap text-left max-w-xs">Email</th>
                                <th className="px-4 py-3 whitespace-nowrap text-left">Phone</th>
                                <th className="px-4 py-3 whitespace-nowrap text-left max-w-xs">Address</th>
                                <th className="px-4 py-3 whitespace-nowrap text-left max-w-xs">Items</th>
                                <th className="px-4 py-3 whitespace-nowrap text-right">Total (Rs.)</th>
                                <th className="px-4 py-3 whitespace-nowrap text-center">Status</th>
                                <th className="px-4 py-3 whitespace-nowrap text-left">Date</th>
                                <th className="px-4 py-3 whitespace-nowrap text-right">Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {sortedFilteredOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={11} className="text-center py-6 text-gray-500">No orders found.</td>
                                </tr>
                            ) : (
                                sortedFilteredOrders.map(o => (
                                    <tr key={o.id} className="hover:bg-indigo-50 border-b border-gray-200">
                                        <td className="px-4 py-2 font-medium">{o.patientName || '—'}</td>
                                        <td className="px-4 py-2">{o.guardianName || '—'}</td>
                                        <td className="px-4 py-2 max-w-xs truncate"
                                            title={o.email}>{o.email || '—'}</td>
                                        <td className="px-4 py-2">{o.phone || '—'}</td>
                                        <td className="px-4 py-2 max-w-xs truncate"
                                            title={o.address}>{o.address || '—'}</td>
                                        <td>
                                            {o.items && o.items.length > 0 ? (
                                                o.items.map((item, index) => (
                                                    <div key={index}>{item.name} × {item.quantity}</div>
                                                ))
                                            ) : "—"}
                                        </td>
                                        <td className="px-4 py-2 text-right font-semibold">
                                            Rs.{typeof o.total === 'number' ? o.total.toFixed(2) : '0.00'}
                                        </td>
                                        <td className="px-4 py-2 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <span
                                                    className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                                                        {
                                                            Pending: "bg-yellow-100 text-yellow-800",
                                                            Processing: "bg-blue-100 text-blue-800",
                                                            Delivered: "bg-green-100 text-green-800",
                                                            Cancelled: "bg-red-100 text-red-800",
                                                        }[o.status]
                                                    }`}
                                                >
      {
          {
              Pending: <Clock size={14}/>,
              Processing: <Loader size={14} className="animate-spin"/>,
              Delivered: <CheckCircle size={14}/>,
              Cancelled: <XCircle size={14}/>,
          }[o.status]
      }
                                                    {o.status}
                                                </span>
                                                <select
                                                    value={o.status}
                                                    onChange={e => handleStatusChange(o.id, e.target.value)}
                                                    className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-300"
                                                    aria-label="Change status"
                                                >
                                                    {['Pending', 'Processing', 'Delivered', 'Cancelled'].map(s => (
                                                        <option key={s} value={s}>{s}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </td>
                                        <td className="px-4 py-2">{new Date(o.date).toLocaleDateString()}</td>
                                        <td className="px-4 py-2 text-center space-x-3">
                                            <button onClick={() => setSelectedOrder(o)} title="View order details"
                                                    className="text-indigo-600 hover:text-indigo-900 transition">
                                                <FaEye/>
                                            </button>
                                            <button onClick={() => handleDeleteOrder(o.id)} title="Delete order"
                                                    className="text-red-500 hover:text-red-700 transition">
                                                <FaTrash/>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>
                        <div className="flex justify-center mt-6 gap-4 text-indigo-700 text-sm font-semibold">
                            <button
                                onClick={() => setOrderPage(p => Math.max(p - 1, 1))}
                                disabled={orderPage === 1}
                                className="px-3 py-1 rounded hover:bg-indigo-100 disabled:text-gray-400"
                            >
                                ← Prev
                            </button>
                            <span>Page {orderPage} of {totalOrderPages || 1}</span>
                            <button
                                onClick={() => setOrderPage(p => Math.min(p + 1, totalOrderPages))}
                                disabled={orderPage === totalOrderPages}
                                className="px-3 py-1 rounded hover:bg-indigo-100 disabled:text-gray-400"
                            >
                                Next →
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === "pending" && (
                    <div className="bg-emerald-50/80 from-teal-50 via-white to-purple-50 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">
                            🕓 Pending User Approvals
                        </h2>
                        {message && (
                            <div className={`mb-4 p-3 rounded-md text-white ${
                                messageType === "success" ? "bg-green-500" : "bg-red-500"
                            }`}>
                                {message}
                            </div>
                        )}
                        <input
                            type="text"
                            placeholder="Search pending users by name..."
                            value={pendingSearch}
                            onChange={(e) => {
                                setPendingSearch(e.target.value);
                                setPendingPage(1);
                            }}
                            className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />

                        {/* ✅ NEW: SORT SELECTOR FOR PENDING USERS */}
                        <div className="flex items-center gap-4 mb-6">
                            <label className="text-sm font-medium text-gray-700">Sort by:</label>
                            <SortSelector
                                onSort={handlePendingSort}
                                currentSort={pendingSort}
                                options={[
                                    { value: "name", label: "Name A-Z" },
                                    { value: "name", label: "Name Z-A" },
                                    { value: "email", label: "Email A-Z" },
                                    { value: "email", label: "Email Z-A" },
                                    { value: "createdAt", label: "Latest First" },
                                    { value: "createdAt", label: "Oldest First" },
                                ]}
                            />
                        </div>

                        {loadingUsers ? (
                            <p className="text-teal-600 font-medium">Loading pending users...</p>
                        ) : (
                            <>
                                <table
                                    className="w-full text-left border-collapse border border-stone-300 rounded-xl overflow-hidden shadow">
                                    <thead className="bg-teal-100 text-teal-800 uppercase text-sm">
                                    <tr>
                                        <th className="p-3">Name</th>
                                        <th className="p-3">Email</th>
                                        <th className="p-3 text-right">Actions</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {paginate(sortedFilteredPending, pendingPage, pendingUsersPerPage).map((user) => (
                                        <tr
                                            key={user._id || user.id || "unknown"}
                                            className="even:bg-purple-50 hover:bg-purple-100 transition duration-200"
                                        >
                                            <td className="p-3">{user.name || "Unnamed"}</td>
                                            <td className="p-3">{user.email || "No Email"}</td>
                                            <td className="p-3 text-right space-x-2">
                                                <button
                                                    onClick={() => handleApproveUser(user)}
                                                    className="bg-gradient-to-r from-green-400 to-teal-500 hover:from-green-500 hover:to-teal-600 text-white px-4 py-1.5 rounded-xl shadow-md transition"
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleDeclineUser(user)}
                                                    className="bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white px-4 py-1.5 rounded-xl shadow-md transition"
                                                >
                                                    Decline
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredPending.length === 0 && (
                                        <tr>
                                            <td colSpan="3" className="text-center py-6 text-gray-500">
                                                No pending users found.
                                            </td>
                                        </tr>
                                    )}
                                    </tbody>
                                </table>
                                {/* Pagination */}
                                <div className="flex justify-center mt-6 gap-4 text-teal-600">
                                    <button
                                        onClick={() => setPendingPage((prev) => Math.max(prev - 1, 1))}
                                        disabled={pendingPage === 1}
                                        className="disabled:text-gray-300"
                                    >
                                        ←
                                    </button>
                                    <span className="font-medium px-3">
            Page {pendingPage} of {totalPendingPages}
          </span>
                                    <button
                                        onClick={() =>
                                            setPendingPage((prev) => Math.min(prev + 1, totalPendingPages))
                                        }
                                        disabled={pendingPage === totalPendingPages}
                                        className="disabled:text-gray-300"
                                    >
                                        →
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {activeTab === "userManagement" && (
                    <div className="bg-emerald-50/80 from-purple-50 via-white to-teal-50 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">
                            ✅ Approved Users
                        </h2>
                        <input
                            type="text"
                            placeholder="Search approved users by name..."
                            value={approvedSearch}
                            onChange={(e) => {
                                setApprovedSearch(e.target.value);
                                setApprovedPage(1);
                            }}
                            className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />

                        {/* ✅ NEW: SORT SELECTOR FOR APPROVED USERS */}
                        <div className="flex items-center gap-4 mb-6">
                            <label className="text-sm font-medium text-gray-700">Sort by:</label>
                            <SortSelector
                                onSort={handleApprovedSort}
                                currentSort={approvedSort}
                                options={[
                                    { value: "name", label: "Name A-Z" },
                                    { value: "name", label: "Name Z-A" },
                                    { value: "email", label: "Email A-Z" },
                                    { value: "email", label: "Email Z-A" },
                                    { value: "createdAt", label: "Latest First" },
                                ]}
                            />
                        </div>

                        {loadingApprovedUsers ? (
                            <p className="text-teal-600 font-medium">Loading approved users...</p>
                        ) : (
                            <>
                                <table
                                    className="w-full text-left border-collapse border border-gray-300 rounded-xl overflow-hidden shadow">
                                    <thead className="bg-teal-100 text-teal-800 uppercase text-sm">
                                    <tr>
                                        <th className="p-3">Name</th>
                                        <th className="p-3">Email</th>
                                        <th className="p-3 text-right">Actions</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {paginate(sortedFilteredApproved, approvedPage, approvedUsersPerPage).map((user) => (
                                        <tr
                                            key={user._id || user.id || "unknown"}
                                            className="even:bg-purple-50 hover:bg-purple-100 transition duration-200"
                                        >
                                            <td className="p-3">{user.name || "Unnamed"}</td>
                                            <td className="p-3">{user.email || "No Email"}</td>
                                            <td className="p-3 text-right">
                                                <button
                                                    aria-label="Delete User"
                                                    onClick={() => handleDeleteUser(user)}
                                                    className="text-rose-500 hover:text-rose-700 transition duration-200"
                                                >
                                                    <FaTrash size={18}/>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredApproved.length === 0 && (
                                        <tr>
                                            <td colSpan="3" className="text-center py-6 text-gray-500">
                                                No approved users found.
                                            </td>
                                        </tr>
                                    )}
                                    </tbody>
                                </table>
                                {/* Pagination */}
                                <div className="flex justify-center mt-6 gap-4 text-teal-600">
                                    <button
                                        onClick={() => setApprovedPage((prev) => Math.max(prev - 1, 1))}
                                        disabled={approvedPage === 1}
                                        className="disabled:text-gray-300"
                                    >
                                        ←
                                    </button>
                                    <span className="font-medium px-3">
            Page {approvedPage} of {totalApprovedPages}
          </span>
                                    <button
                                        onClick={() =>
                                            setApprovedPage((prev) => Math.min(prev + 1, totalApprovedPages))
                                        }
                                        disabled={approvedPage === totalApprovedPages}
                                        className="disabled:text-gray-300"
                                    >
                                        →
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {activeTab === "articles" && (
                    <div className="bg-emerald-50/80 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">📚 Articles</h2>
                        <input
                            type="text"
                            placeholder="Search articles by title..."
                            value={articleSearch}
                            onChange={(e) => {
                                setArticleSearch(e.target.value);
                                setArticlePage(1);
                            }}
                            className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />

                        {/* ✅ NEW: SORT SELECTOR FOR ARTICLES */}
                        <div className="flex items-center gap-4 mb-6">
                            <label className="text-sm font-medium text-gray-700">Sort by:</label>
                            <SortSelector
                                onSort={handleArticleSort}
                                currentSort={articleSort}
                                options={[
                                    { value: "title", label: "Title A-Z" },
                                    { value: "title", label: "Title Z-A" },
                                    { value: "createdAt", label: "Newest First" },
                                    { value: "createdAt", label: "Oldest First" },
                                ]}
                            />
                        </div>

                        {/* ✅ Pass sorted data to ManageArticles */}
                        <ManageArticles
                            setMessage={setMessage}
                            setMessageType={setMessageType}
                            articles={sortedFilteredArticles}
                        />
                    </div>
                )}

                {activeTab === "vacancies" && (
                    <div className="bg-emerald-50/80 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">💼 Manage Vacancies</h2>
                        <input
                            type="text"
                            placeholder="Search vacancies by title..."
                            value={vacancySearch}
                            onChange={(e) => {
                                setVacancySearch(e.target.value);
                                setVacancyPage(1);
                            }}
                            className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />

                        {/* ✅ NEW: SORT SELECTOR FOR VACANCIES */}
                        <div className="flex items-center gap-4 mb-6">
                            <label className="text-sm font-medium text-gray-700">Sort by:</label>
                            <SortSelector
                                onSort={handleVacancySort}
                                currentSort={vacancySort}
                                options={[
                                    { value: "title", label: "Title A-Z" },
                                    { value: "title", label: "Title Z-A" },
                                    { value: "createdAt", label: "Newest First" },
                                    { value: "createdAt", label: "Oldest First" },
                                ]}
                            />
                        </div>

                        {/* ✅ Pass sorted data to ManageVacancies */}
                        <ManageVacancies
                            setMessage={setMessage}
                            setMessageType={setMessageType}
                            vacancies={sortedFilteredVacancies}
                        />
                    </div>
                )}

                {activeTab === "appointments" && (
                    <div className="bg-emerald-50/80 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">📅 Appointments</h2>
                        <AdminAppointments
                            setMessage={setMessage}
                            setMessageType={setMessageType}
                        />
                    </div>
                )}

                {activeTab === "contact" && (
                    <div className="bg-emerald-50/80 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">✉️ Contact Messages</h2>
                        <input
                            type="text"
                            placeholder="Search messages by name or email..."
                            value={contactSearch}
                            onChange={(e) => {
                                setContactSearch(e.target.value);
                                setContactPage(1);
                            }}
                            className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />

                        {/* ✅ NEW: SORT SELECTOR FOR CONTACT MESSAGES */}
                        <div className="flex items-center gap-4 mb-6">
                            <label className="text-sm font-medium text-gray-700">Sort by:</label>
                            <SortSelector
                                onSort={handleContactSort}
                                currentSort={contactSort}
                                options={[
                                    { value: "name", label: "Name A-Z" },
                                    { value: "name", label: "Name Z-A" },
                                    { value: "email", label: "Email A-Z" },
                                    { value: "email", label: "Email Z-A" },
                                    { value: "createdAt", label: "Newest First" },
                                    { value: "createdAt", label: "Oldest First" },
                                ]}
                            />
                        </div>

                        {/* ✅ Pass sorted data to ContactPage */}
                        <ContactPage
                            contactData={sortedFilteredContact}
                        />
                    </div>
                )}

                {activeTab === "manageDoctors" && (
                    <div className="bg-emerald-50/80 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">👨‍⚕️ Manage Doctors</h2>
                        <ManageDoctors
                            setMessage={setMessage}
                            setMessageType={setMessageType}
                        />
                    </div>
                )}

                {activeTab === "healthTips" && (
                    <div className="bg-emerald-50/80 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">💡 Health Tips</h2>
                        <input
                            type="text"
                            placeholder="Search tips by title..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />

                        {/* ✅ NEW: SORT SELECTOR FOR HEALTH TIPS */}
                        <div className="flex items-center gap-4 mb-6">
                            <label className="text-sm font-medium text-gray-700">Sort by:</label>
                            <SortSelector
                                onSort={handleTipSort}
                                currentSort={tipSort}
                                options={[
                                    { value: "title", label: "Title A-Z" },
                                    { value: "title", label: "Title Z-A" },
                                    { value: "createdAt", label: "Newest First" },
                                    { value: "createdAt", label: "Oldest First" },
                                ]}
                            />
                        </div>

                        {/* ✅ Pass sorted data to ManageHealthTips */}
                        <ManageHealthTips
                            tips={sortedFilteredTips}
                            setTips={setTips}
                            setMessage={setMessage}
                            setMessageType={setMessageType}
                            addHealthTip={addHealthTip}
                            deleteHealthTip={deleteHealthTip}
                        />
                    </div>
                )}

                {activeTab === "doctorChanneling" && (
                    <div className="bg-emerald-50/80 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">🩺 Doctor Channeling</h2>
                        <ManageChanneling
                            setMessage={setMessage}
                            setMessageType={setMessageType}
                        />
                    </div>
                )}

                {activeTab === "jobapplications" && (
                    <div className="bg-emerald-50/80 p-6 rounded-2xl shadow-xl">
                        <h2 className="text-3xl font-semibold mb-5 text-teal-700">📄 Job Applications</h2>
                        <input
                            type="text"
                            placeholder="Search applications by name..."
                            value={jobapplicationsSearch}
                            onChange={(e) => {
                                setJobapplicationsSearch(e.target.value);
                                setJobapplicationsPage(1);
                            }}
                            className="mb-5 px-4 py-2 border border-purple-200 rounded-xl w-full max-w-md shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />

                        {/* ✅ NEW: SORT SELECTOR FOR JOB APPLICATIONS */}
                        <div className="flex items-center gap-4 mb-6">
                            <label className="text-sm font-medium text-gray-700">Sort by:</label>
                            <SortSelector
                                onSort={handleJobAppSort}
                                currentSort={jobAppSort}
                                options={[
                                    { value: "name", label: "Name A-Z" },
                                    { value: "name", label: "Name Z-A" },
                                    { value: "appliedDate", label: "Latest First" },
                                    { value: "appliedDate", label: "Oldest First" },
                                ]}
                            />
                        </div>

                        {/* ✅ Pass sorted data to ManageApplications */}
                        <ManageApplications
                            setMessage={setMessage}
                            setMessageType={setMessageType}
                            applications={sortedFilteredJobApplications}
                        />
                    </div>
                )}
            </main>
        </div>
    );
}