import React, { useEffect, useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { COLORS, FONTS } from "../../constant";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { loginSuperAdmin } from "../../features/auth/authSlice";
import { toast } from "react-toastify";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    const token =
      localStorage.getItem("admin_access_token") ||
      localStorage.getItem("accessToken") ||
      localStorage.getItem("adminToken") ||
      localStorage.getItem("token");
    if (isAuthenticated || token) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    try {
      await dispatch(
        loginSuperAdmin({ email: email.trim(), password })
      ).unwrap();

      toast.success("Welcome back, Super Admin!");
      navigate("/dashboard", { replace: true });
    } catch (err: any) {
      toast.error(err || "Login failed. Please verify your credentials.");
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Left Section */}
      <div className="flex flex-1 bg-white items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <span style={{ ...FONTS.card_Numbers, color: COLORS.red_color }}>
                HRMS Platform Console
              </span>
            </div>
          </div>

          {/* Welcome Text */}
          <h1
            className="mb-2"
            style={{
              ...FONTS.logintext,
              color: COLORS.primary_black,
            }}
          >
            Platform Super Admin
          </h1>
          <p
            className="mb-8"
            style={{
              ...FONTS.large_card_description3,
              color: COLORS.grey,
            }}
          >
            Sign in to manage tenants, subscriptions, and platform infrastructure
          </p>

          <form onSubmit={handleSignIn}>
            {/* Email Input */}
            <div className="mb-5">
              <label
                className="block mb-2 font-medium text-xs text-gray-700 uppercase tracking-wider"
              >
                Super Admin Email
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@hrms.com"
                className="w-full py-2.5 px-3.5 text-sm border border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              />
            </div>

            {/* Password Input */}
            <div className="mb-4">
              <label
                className="block mb-2 font-medium text-xs text-gray-700 uppercase tracking-wider"
              >
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full py-2.5 px-3.5 pr-10 text-sm border border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex justify-between items-center mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-red-600 focus:ring-red-500"
                />
                <span className="text-xs text-gray-600">Remember session</span>
              </label>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md shadow transition flex items-center justify-center gap-2 text-sm disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Authenticating...
                </>
              ) : (
                "Sign In to Platform Console"
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 hidden lg:flex flex-col items-center justify-center p-12 text-white">
        <div className="max-w-md text-center">
          <h2 className="text-2xl font-bold mb-3">Enterprise Multi-Tenant HRMS</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Centralized orchestration engine for tenant provisioning, multi-tenant databases, RBAC governance, and platform health.
          </p>
        </div>
      </div>
    </div>
  );
}
