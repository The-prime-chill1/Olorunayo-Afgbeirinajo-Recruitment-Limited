import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { usePlatform } from "../context/PlatformContext";

/**
 * Checks if the current admin session is valid and not expired
 */
export function isAdminSessionValid() {
  try {
    const sessionToken = sessionStorage.getItem("oarl_admin_session");
    const sessionExpiry = sessionStorage.getItem("oarl_admin_session_expiry");
    if (!sessionToken || !sessionExpiry) return false;
    const now = Date.now();
    if (now > parseInt(sessionExpiry, 10)) {
      // Session expired
      sessionStorage.removeItem("oarl_admin_session");
      sessionStorage.removeItem("oarl_admin_session_expiry");
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Creates or refreshes an authenticated admin session for 2 hours
 */
export function createAdminSession() {
  const token = "oarl_adm_" + Math.random().toString(36).substring(2) + Date.now().toString(36);
  const twoHours = 2 * 60 * 60 * 1000;
  sessionStorage.setItem("oarl_admin_session", token);
  sessionStorage.setItem("oarl_admin_session_expiry", String(Date.now() + twoHours));
  return token;
}

/**
 * Clears the admin session on logout
 */
export function clearAdminSession() {
  sessionStorage.removeItem("oarl_admin_session");
  sessionStorage.removeItem("oarl_admin_session_expiry");
}

/**
 * ProtectedRoute Component
 * Guards routes based on role requirement: 'admin' | 'candidate' | 'employer'
 */
export default function ProtectedRoute({ children, roleRequired = "admin" }) {
  const { activeRole, currentCandidate, employerUser } = usePlatform();
  const location = useLocation();

  if (roleRequired === "admin") {
    const isValidAdmin = isAdminSessionValid() || (activeRole === "admin" && sessionStorage.getItem("oarl_admin_session"));
    if (!isValidAdmin) {
      return (
        <Navigate
          to="/admin/login"
          state={{ from: location.pathname, message: "Administrator session required. Please sign in." }}
          replace
        />
      );
    }
    return children;
  }

  if (roleRequired === "candidate") {
    const hasCandidate = Boolean(currentCandidate && (currentCandidate.account?.email || currentCandidate.id));
    if (!hasCandidate) {
      return (
        <Navigate
          to="/candidate/login"
          state={{ from: location.pathname, message: "Please sign in to access your Candidate Portal." }}
          replace
        />
      );
    }
    return children;
  }

  if (roleRequired === "employer") {
    const hasEmployer = Boolean(employerUser && (employerUser.email || employerUser.companyName));
    if (!hasEmployer) {
      return (
        <Navigate
          to="/employer/login"
          state={{ from: location.pathname, message: "Please sign in to access your Employer Portal." }}
          replace
        />
      );
    }
    return children;
  }

  return children;
}
