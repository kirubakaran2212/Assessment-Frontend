import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { logoutSuperAdmin, clearAuth } from "../../features/auth/authSlice";
import {
  Menu,
  Search,
  ChevronDown,
  LogOut,
  Shield,
  Bell,
  Activity,
  User,
  Settings,
} from "lucide-react";
import { toast } from "react-toastify";

interface Props {
  toggleSidebar: () => void;
}

const Navbar: React.FC<Props> = ({ toggleSidebar }) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const { health } = useSelector((state: RootState) => state.dashboard);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await dispatch(logoutSuperAdmin()).unwrap();
    } catch {
      dispatch(clearAuth());
    } finally {
      toast.success("Logged out successfully");
      navigate("/adminlogin", { replace: true });
    }
  };

  return (
    <nav className="w-full bg-[#1F1F26] text-white px-4 py-2.5 shadow-md relative border-b border-slate-800 shrink-0">
      <div className="flex items-center justify-between gap-4">
        {/* LEFT: Menu Toggle + Brand Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition cursor-pointer"
            title="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <span className="font-bold font-medium">HRMS</span>
            <span className="hidden sm:inline-block text-[10px] font-semibold tracking-widest uppercase bg-red-600/30 text-red-400 px-2 py-0.5 rounded border border-red-500/30">
              Platform Super Admin
            </span>
          </div>
        </div>

        {/* CENTER: Search Bar (Desktop) */}
        <div className="hidden md:flex items-center flex-1 max-w-md bg-[#2A2A33] px-3 py-1.5 rounded-lg border border-slate-700/60 focus-within:border-red-500/80 transition">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search tenants, subscriptions, modules..."
            className="bg-transparent outline-none ml-2 w-full text-xs text-slate-200 placeholder-slate-400"
          />
        </div>

        {/* RIGHT SECTION: Telemetry Indicator + Profile Dropdown */}
        <div className="flex items-center gap-3 shrink-0 relative" ref={dropdownRef}>
          {/* Live Telemetry Status Pill */}
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#2A2A33] border border-slate-700 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[11px] text-slate-300">
              {health?.overallStatus === "HEALTHY" ? "Cluster Healthy" : "Cluster Operational"}
            </span>
          </div>

          {/* Quick Notifications */}
          <button
            onClick={() => navigate("/notification_templates")}
            className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition cursor-pointer relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
          </button>

          {/* User Profile Pill */}
          <button
            onClick={() => setOpenDropdown(!openDropdown)}
            className="flex items-center gap-2 px-2 py-1 hover:bg-white/10 rounded-lg transition cursor-pointer text-left"
          >
            <div className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              {user?.email ? user.email.charAt(0).toUpperCase() : "A"}
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-semibold leading-tight text-slate-200 truncate max-w-[120px]">
                {user?.email || "Super Admin"}
              </div>
              <div className="text-[10px] text-slate-400">Root Administrator</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Dropdown Menu */}
          {openDropdown && (
            <div className="absolute right-0 top-12 bg-[#2A2A33] text-white shadow-xl rounded-xl w-52 border border-slate-700 z-50 overflow-hidden py-1">
              <div className="px-3.5 py-2.5 border-b border-slate-700/80">
                <div className="text-xs font-bold text-white truncate">{user?.email || "Super Admin"}</div>
                <div className="text-[10px] text-emerald-400 font-medium">Session Active (Full Access)</div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    navigate("/users/user-directory");
                    setOpenDropdown(false);
                  }}
                  className="flex items-center gap-2.5 px-3.5 py-2 w-full hover:bg-white/10 text-xs text-slate-300 hover:text-white transition cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-slate-400" /> Platform Directory
                </button>

                <button
                  onClick={() => {
                    navigate("/settings_configuration");
                    setOpenDropdown(false);
                  }}
                  className="flex items-center gap-2.5 px-3.5 py-2 w-full hover:bg-white/10 text-xs text-slate-300 hover:text-white transition cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5 text-slate-400" /> System Settings
                </button>
              </div>

              <div className="border-t border-slate-700/80 pt-1">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2.5 px-3.5 py-2 w-full hover:bg-red-600/20 text-xs text-red-400 hover:text-red-300 transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out of Platform
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
