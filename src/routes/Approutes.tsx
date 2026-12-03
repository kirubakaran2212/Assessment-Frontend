import { Route, Routes, Navigate } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import SubscriptionBilling from "../pages/subscripitionbilling/billing";
import SystemMaintenace from "../pages/SystemMaintanence/Maintenace";
import SecurityCompliance from "../pages/SecurityCompliance/SecurityCompliance";
import SettingsandConfiguration from "../pages/Settings & Configuration/Setting";
import UserManagementDashboard from "../components/User&RoleManagement/UserDirectory/UserRole";
import SystemDashboard from "../components/SystemMaintance/Systemlogs";
import FeatureConfiguration from "../pages/FeatureConfiguration/FeatureConfiguration";
import AnalyticsReport from "../pages/Analyticsrepots/report";
import TenentManagement from "../components/TenentManagement/TenentManagement";
import IntegrationPage from "../pages/Integration/IntegrationPage";
import Support_Feedback from "../pages/support&Feedback/Support_Feedback";
import NotificationTemplate from "../pages/Notification/NotificationTemplate";
import Audit_Monitoring from "../pages/Audit_Monitoring/audit_monitoring";
import AdminLogin from "../pages/adminlogin/AdminLogin";
import SignUp from "../components/AdminLogin/SignUp";
import ForgotPassword from "../components/AdminLogin/ForgotPassword";
import VerifyOTP from "../components/AdminLogin/VerifyOTP";
import { ProtectedRoute, PublicRoute } from "./ProtectedRoute";

const Approutes = () => {
  return (
    <Routes>
      {/* Public Auth Routes (Redirects to dashboard if already logged in) */}
      <Route element={<PublicRoute />}>
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/adminsignup" element={<SignUp />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
      </Route>

      {/* Protected Super Admin Portal Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="tenant" element={<TenentManagement />} />
          <Route path="subscription_billing" element={<SubscriptionBilling />} />
          <Route path="system_maintenance/maintenance" element={<SystemMaintenace />} />
          <Route path="security_compliance" element={<SecurityCompliance />} />
          <Route path="settings_configuration" element={<SettingsandConfiguration />} />

          {/* Users & Roles Sub-Routes */}
          <Route path="users" element={<Navigate to="/users/user-directory" replace />} />
          <Route path="users/user-directory" element={<UserManagementDashboard />} />
          <Route path="users/role" element={<UserManagementDashboard />} />
          <Route path="users/permissions" element={<UserManagementDashboard />} />

          <Route path="system_logs" element={<SystemDashboard />} />
          <Route path="feature_configuration" element={<FeatureConfiguration />} />
          <Route path="analytics_reports" element={<AnalyticsReport />} />
          <Route path="integration_api" element={<IntegrationPage />} />
          <Route path="support_feedback" element={<Support_Feedback />} />
          <Route path="notification_templates" element={<NotificationTemplate />} />
          <Route path="audit_monitoring" element={<Audit_Monitoring />} />
        </Route>
      </Route>

      {/* Catch-all fallback */}
      <Route path="*" element={<Navigate to="/adminlogin" replace />} />
    </Routes>
  );
};

export default Approutes;
