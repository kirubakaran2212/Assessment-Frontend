import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { COLORS, FONTS } from "../../constant";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { forgotPasswordSuperAdmin } from "../../features/auth/authSlice";
import { toast } from "react-toastify";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { otpLoading } = useSelector((state: RootState) => state.auth);

  const [email, setEmail] = useState("");

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your registered email address");
      return;
    }

    try {
      const res: any = await dispatch(forgotPasswordSuperAdmin(email.trim())).unwrap();
      toast.success(res?.message || "6-digit OTP sent to your email!");
      navigate(`/verify-otp?email=${encodeURIComponent(email.trim())}`);
    } catch (err: any) {
      toast.error(err || "Failed to send OTP. Please check your email address.");
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Left Section */}
      <div className="flex flex-1 bg-white items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Back to Login */}
          <button
            onClick={() => navigate("/adminlogin")}
            className="flex items-center gap-1.5 mb-6 text-xs text-slate-500 hover:text-slate-800 transition cursor-pointer"
          >
            <ArrowLeft size={16} /> Back to Sign In
          </button>

          {/* Logo */}
          <div className="mb-6">
            <div className="flex items-center gap-3">
              <span style={{ ...FONTS.card_Numbers, color: COLORS.red_color }}>
                HRMS Platform Console
              </span>
            </div>
          </div>

          {/* Titles */}
          <h1
            className="mb-2"
            style={{
              ...FONTS.logintext,
              color: COLORS.primary_black,
            }}
          >
            Forgot Password?
          </h1>

          <p
            className="mb-6"
            style={{
              ...FONTS.large_card_description3,
              color: COLORS.grey,
            }}
          >
            Enter your platform email address and we'll dispatch a 6-digit verification OTP.
          </p>

          <form onSubmit={handleSendOtp}>
            {/* Email Input */}
            <div className="mb-5">
              <label className="block mb-1.5 font-medium text-xs text-gray-700 uppercase tracking-wider">
                Platform Email Address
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={otpLoading}
              className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md shadow transition flex items-center justify-center gap-2 text-sm disabled:opacity-60 cursor-pointer"
            >
              {otpLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Dispatching OTP...
                </>
              ) : (
                "Send Verification OTP"
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Right Section */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 flex-col items-center justify-center p-12 text-white">
        <div className="max-w-md text-center">
          <h2 className="text-2xl font-bold mb-3">Password Recovery</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Secure token-based password reset for super admins and platform operations engineers.
          </p>
        </div>
      </div>
    </div>
  );
}
