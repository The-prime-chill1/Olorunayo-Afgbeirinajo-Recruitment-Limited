import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BottomLiveBar from "./components/BottomLiveBar";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import { ServicesHub, ServiceDetail } from "./pages/Services";
import GlobalOpportunities from "./pages/GlobalOpportunities";
import Jobs from "./pages/Jobs";
import Industries from "./pages/Industries";
import HowItWorks from "./pages/HowItWorks";
import WhyChooseUs from "./pages/WhyChooseUs";
import ForEmployers from "./pages/ForEmployers";
import ForCandidates from "./pages/ForCandidates";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

// Candidate Portal Pages
import CandidateRegister from "./pages/candidate/Register";
import CandidateLogin from "./pages/candidate/Login";
import CandidateDashboard from "./pages/candidate/Dashboard";
import CandidatePayment from "./pages/candidate/Payment";

// Employer Portal Pages
import EmployerRegister from "./pages/employer/Register";
import EmployerLogin from "./pages/employer/Login";
import EmployerDashboard from "./pages/employer/Dashboard";
import EmployerPostVacancy from "./pages/employer/PostVacancy";

// Admin CRM Portal Pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

// Security Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const fullScreenRoutes = ["/admin", "/admin/login"];
  const isFullScreen = fullScreenRoutes.includes(location.pathname);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <ScrollToTop />
      {!isFullScreen && <Navbar />}
      <main style={{ flex: 1 }}>
        <Routes>
          {/* Public Corporate Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesHub />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/global-opportunities" element={<GlobalOpportunities />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/why-choose-us" element={<WhyChooseUs />} />
          <Route path="/for-employers" element={<ForEmployers />} />
          <Route path="/for-candidates" element={<ForCandidates />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

          {/* Candidate Portal Routes */}
          <Route path="/candidate" element={<ProtectedRoute roleRequired="candidate"><CandidateDashboard /></ProtectedRoute>} />
          <Route path="/candidate/register" element={<CandidateRegister />} />
          <Route path="/candidate/login" element={<CandidateLogin />} />
          <Route path="/candidate/dashboard" element={<ProtectedRoute roleRequired="candidate"><CandidateDashboard /></ProtectedRoute>} />
          <Route path="/candidate/payment" element={<ProtectedRoute roleRequired="candidate"><CandidatePayment /></ProtectedRoute>} />

          {/* Employer Portal Routes */}
          <Route path="/employer" element={<ProtectedRoute roleRequired="employer"><EmployerDashboard /></ProtectedRoute>} />
          <Route path="/employer/register" element={<EmployerRegister />} />
          <Route path="/employer/login" element={<EmployerLogin />} />
          <Route path="/employer/dashboard" element={<ProtectedRoute roleRequired="employer"><EmployerDashboard /></ProtectedRoute>} />
          <Route path="/employer/post-vacancy" element={<ProtectedRoute roleRequired="employer"><EmployerPostVacancy /></ProtectedRoute>} />

          {/* Admin CRM Portal Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute roleRequired="admin"><AdminDashboard /></ProtectedRoute>} />

          {/* 404 Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isFullScreen && <Footer />}
      {!isFullScreen && <BottomLiveBar />}
    </div>
  );
}
