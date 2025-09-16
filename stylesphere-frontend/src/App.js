import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
// import Layout from './components/Layout';
import Shop from './pages/Pharmacy';
import About from './pages/About';
import Login from './pages/Login';
import Signup from "./pages/Signup";
//import Header from './components/Header';
import MeetMindEase from './components/MeetMindEase';
import StyloChat from './components/MindEaseChat';
// import StyloChat from './pages/StyloChat';
// import StyloPage from './pages/StyloPage';
import ProductList from './pages/Product';
import ProductDetails from './pages/ProductDetails';
import AdminDashboard from "./admin/AdminDashboard";
import StaffDashboard from './pages/StaffDashboard';
import UserManagement from './pages/UserManagement';
import CheckoutPage from './pages/CheckoutPage';
import ArticlesPage from './pages/ArticlesPage';
import AdminOrders from './admin/AdminOrders';
import TestMotion from './pages/TestMotion';
import ManageArticles from "./components/ManageArticles";
import ManageVacancies from "./components/ManageVacancies";
import VacanciesPage from "./pages/VacanciesPage";
import JobApplicationForm from "./pages/JobApplicationForm";
// import ManageApplications from "./components/admin/ApplicationViewer";
import ManageApplications from "./components/ManageApplications";
import ManageHealthTips from "./components/ManageHealthTips";
import HealthTipsPage from './components/HealthTipsPage';
import MentalHealthTips from "./pages/MentalHealthTips";
import ContactPage from "./pages/ContactPage";
import Contact from './pages/Contact';
import DoctorChanneling from './pages/DoctorChanneling';
// import AdminAppointments from "./pages/AdminAppointments";

// import AuthChoice from './pages/AuthChoice';



function App() {
    return (
        <Router>
            <Routes>
                {/* First page = Login / Signup choice */}
                {/*<Route path="/" element={<AuthChoice />} />*/}
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
                {/*<Route path="/stylo" element={<StyloPage />} />*/}
                {/*<Route path="/products" element={<ProductList />} />*/}
                {/*<Route path="/product/:id" element={<ProductDetails />} />*/}
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/staff-dashboard" element={<HomePage />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/stylo" element={<StyloChat />} />
                <Route path="/meetstylo" element={<MeetMindEase />} />
                <Route path="/admin-dashboard/user-management" element={<UserManagement />} />
                <Route path="*" element={<div>404 - Page Not Found</div>} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/articles" element={<ArticlesPage />} />
                <Route path="/admin-dashboard/orders" element={<AdminOrders />} />
                <Route path="/admin-dashboard/articles" element={<ManageArticles />} />
                <Route path="/testmotion" element={<TestMotion />} />
                {/*<Route path="/vacancies" element={<ManageVacancies />} />*/}
                <Route path="/vacancies" element={<VacanciesPage />} />
                <Route path="/apply/:id" element={<JobApplicationForm />} />
                <Route path="/admin/applications" element={<ManageApplications />} />
                <Route path="/admin/applications" element={<ManageApplications />} />
                <Route path="/apply/:id" element={<JobApplicationForm />} />
                <Route path="/manage-applications" element={<ManageApplications />} />
                <Route path="/admin/health-tips" element={<ManageHealthTips />} />
                <Route path="/health-tips" element={<HealthTipsPage />} />
                <Route path="/mental-health-tips" element={<MentalHealthTips />} /> {/* 👈 This path must match */}
                <Route path="/admin/contact" element={<ContactPage />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/doctor" element={<DoctorChanneling />} />
                {/*<Route path="/appointment" element={<AdminAppointments />} />*/}


            </Routes>

        </Router>
    );
}

export default App;
