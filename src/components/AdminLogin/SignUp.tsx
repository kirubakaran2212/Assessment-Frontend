import React, { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { COLORS, FONTS } from "../../constant";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { signupSuperAdmin } from "../../features/auth/authSlice";
import { toast } from "react-toastify";

export default function SignUp() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Please enter email and password");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await dispatch(
        signupSuperAdmin({
          email: email.trim(),
          password,
          phone: phone.trim() || undefined,
        })
      ).unwrap();

      toast.success("Platform account created successfully!");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err || "Failed to create account");
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* LEFT SIDE */}
      <div className="flex flex-1 bg-white justify-center items-center px-6 sm:px-10">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-4 flex items-center gap-3">
            <span style={{ ...FONTS.card_Numbers, color: COLORS.red_color }}>
              HRMS Platform Console
            </span>
          </div>

          {/* Heading */}
          <h1 style={{ ...FONTS.logintext }} className="mb-1">
            Register Platform Account
          </h1>
          <p
            style={{ ...FONTS.large_card_description3, color: COLORS.grey }}
            className="mb-6"
          >
            Create an administrative account for platform management
          </p>

          <form onSubmit={handleSignUp}>
            {/* Email */}
            <div className="mb-4">
              <label className="block mb-1.5 font-medium text-xs text-gray-700 uppercase tracking-wider">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@platform.io"
                className="w-full py-2.5 px-3.5 text-sm border border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              />
            </div>

            {/* Phone */}
            <div className="mb-4">
              <label className="block mb-1.5 font-medium text-xs text-gray-700 uppercase tracking-wider">
                Phone Number (Optional)
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full py-2.5 px-3.5 text-sm border border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block mb-1.5 font-medium text-xs text-gray-700 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full py-2.5 px-3.5 pr-10 text-sm border border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mb-6">
              <label className="block mb-1.5 font-medium text-xs text-gray-700 uppercase tracking-wider">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full py-2.5 px-3.5 pr-10 text-sm border border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                >
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Sign Up */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md shadow transition flex items-center justify-center gap-2 text-sm disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Creating Account...
                </>
              ) : (
                "Create Platform Account"
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="text-center mt-4">
            <span
              style={{
                ...FONTS.large_card_description3,
                color: COLORS.grey,
              }}
            >
              Already have an account?{" "}
            </span>

            <button
              onClick={() => navigate("/adminlogin")}
              className="text-red-600 hover:text-red-700 font-medium text-sm cursor-pointer ml-1"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 flex-col items-center justify-center p-12 text-white">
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
