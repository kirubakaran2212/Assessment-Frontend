import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { COLORS, FONTS } from "../../constant";
import { toast } from "react-toastify";
import { ArrowLeft, Eye, EyeOff, Loader2, KeyRound } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import {
  verifyOtpSuperAdmin,
  resetPasswordWithOtpSuperAdmin,
  forgotPasswordSuperAdmin,
} from "../../features/auth/authSlice";

export default function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const { otpLoading, loading } = useSelector((state: RootState) => state.auth);

  const queryEmail = new URLSearchParams(location.search).get("email") || "";
  const [email, setEmail] = useState(queryEmail);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  const handleChange = (value: string, index: number) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = otp.join("");
    if (!email.trim()) {
      toast.error("Please provide your email address");
      return;
    }
    if (otpCode.length !== 6) {
      toast.error("Please enter complete 6-digit OTP");
      return;
    }

    try {
      await dispatch(
        verifyOtpSuperAdmin({ email: email.trim(), otp: otpCode })
      ).unwrap();

      toast.success("OTP Verified! Now create your new password.");
      setIsOtpVerified(true);
    } catch (err: any) {
      toast.error(err || "Invalid or expired OTP");
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await dispatch(
        resetPasswordWithOtpSuperAdmin({
          email: email.trim(),
          otp: otp.join(""),
          newPassword,
        })
      ).unwrap();

      toast.success("Password reset successfully! Please sign in.");
      navigate("/adminlogin");
    } catch (err: any) {
      toast.error(err || "Failed to reset password");
    }
  };

  const handleResendOtp = async () => {
    if (!email.trim()) {
      toast.error("Please enter email to resend OTP");
      return;
    }
    try {
      await dispatch(forgotPasswordSuperAdmin(email.trim())).unwrap();
      toast.success("New 6-digit OTP dispatched!");
      setOtp(["", "", "", "", "", ""]);
      setIsOtpVerified(false);
    } catch (err: any) {
      toast.error(err || "Failed to resend OTP");
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Left Section */}
      <div className="flex flex-1 bg-white items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <button
            onClick={() => navigate("/forgotpassword")}
            className="flex items-center gap-1.5 mb-6 text-xs text-slate-500 hover:text-slate-800 transition cursor-pointer"
          >
            <ArrowLeft size={16} /> Back to Forgot Password
          </button>

          {/* Logo */}
          <div className="mb-6">
            <div className="flex items-center gap-3">
              <span style={{ ...FONTS.card_Numbers, color: COLORS.red_color }}>
                HRMS Platform Console
              </span>
            </div>
          </div>

          {/* Heading */}
          <h1
            className="mb-1"
            style={{
              ...FONTS.logintext,
              color: COLORS.primary_black,
            }}
          >
            {isOtpVerified ? "Set New Password" : "Enter Verification OTP"}
          </h1>

          <p
            className="mb-6"
            style={{
              ...FONTS.large_card_description3,
              color: COLORS.grey,
            }}
          >
            {isOtpVerified
              ? "Create a strong password for your super admin platform account."
              : `Enter the 6-digit OTP code sent to ${email || "your registered email"}.`}
          </p>

          {!isOtpVerified ? (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              {!queryEmail && (
                <div>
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
              )}

              {/* OTP Box */}
              <div>
                <label className="block mb-2 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                  6-Digit OTP Code
                </label>
                <div className="flex justify-center gap-2">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleChange(e.target.value, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className="w-11 h-12 text-center text-lg font-bold rounded-lg border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none transition"
                    />
                  ))}
                </div>
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={otpLoading}
                className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md shadow transition flex items-center justify-center gap-2 text-sm disabled:opacity-60 cursor-pointer mt-4"
              >
                {otpLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Verifying Code...
                  </>
                ) : (
                  "Verify OTP Code"
                )}
              </button>

              {/* Resend OTP */}
              <div className="text-center pt-2">
                <span className="text-xs text-gray-500">Didn't receive the OTP? </span>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer ml-1"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-4">
              {/* New Password */}
              <div>
                <label className="block mb-1.5 font-medium text-xs text-gray-700 uppercase tracking-wider">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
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
              <div>
                <label className="block mb-1.5 font-medium text-xs text-gray-700 uppercase tracking-wider">
                  Confirm New Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full py-2.5 px-3.5 text-sm border border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />
              </div>

              {/* Submit Reset */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md shadow transition flex items-center justify-center gap-2 text-sm disabled:opacity-60 cursor-pointer mt-4"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Updating Password...
                  </>
                ) : (
                  "Reset Password & Sign In"
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Right Section */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 flex-col items-center justify-center p-12 text-white">
        <div className="max-w-md text-center">
          <div className="inline-flex p-3 rounded-2xl bg-white/10 backdrop-blur-sm mb-6 border border-white/20">
            <KeyRound size={28} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Two-Factor Authentication</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Verified OTP authentication to guarantee platform security and authorization.
          </p>
        </div>
      </div>
    </div>
  );
}
