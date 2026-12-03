import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import {
  LayoutDashboard,
  Building2,
  Users,
  Shield,
  Key,
  Layers,
  Boxes,
  ShieldCheck,
  Activity,
  Wrench,
  Webhook,
  Bell,
  HelpCircle,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  Search,
  CheckCircle2,
} from "lucide-react";
import { COLORS } from "../../constant";

interface Props {
  isOpen: boolean;
}

interface SubMenuItem {
  title: string;
  path: string;
  icon: any;
}

interface MenuItem {
  title: string;
  path?: string;
  icon: any;
  children?: SubMenuItem[];
}

const Sidebar: React.FC<Props> = ({ isOpen }) => {
  const location = useLocation();
  const { health } = useSelector((state: RootState) => state.dashboard);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Automatically expand parent menu if on a child route
  useEffect(() => {
    if (location.pathname.startsWith("/users")) {
      setOpenSubmenu("Users & Roles");
    } else if (location.pathname.startsWith("/system_maintenance")) {
      setOpenSubmenu("System Maintenance");
    }
  }, [location.pathname]);

  const menuItems: MenuItem[] = [
    {
      title: "Global Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Tenant Management",
      path: "/tenant",
      icon: Building2,
    },
    {
      title: "Users & Roles",
      icon: Users,
      children: [
        {
          title: "User Directory",
          path: "/users/user-directory",
          icon: Users,
        },
        {
          title: "Role Management",
          path: "/users/role",
          icon: Shield,
        },
        {
          title: "Permission Registry",
          path: "/users/permissions",
          icon: Key,
        },
      ],
    },
    {
      title: "Subscription & Billing",
      path: "/subscription_billing",
      icon: Layers,
    },
    // {
    //   title: "Feature Configuration",
    //   path: "/feature_configuration",
    //   icon: Boxes,
    // },
    // {
    //   title: "Security & Compliance",
    //   path: "/security_compliance",
    //   icon: ShieldCheck,
    // },
    // {
    //   title: "Audit & Monitoring",
    //   path: "/audit_monitoring",
    //   icon: Activity,
    // },
    // {
    //   title: "System Maintenance",
    //   path: "/system_maintenance/maintenance",
    //   icon: Wrench,
    // },
    // {
    //   title: "Integration & API",
    //   path: "/integration_api",
    //   icon: Webhook,
    // },
    {
      title: "Notification Templates",
      path: "/notification_templates",
      icon: Bell,
    },
    {
      title: "Analytics & Reports",
      path: "/analytics_reports",
      icon: BarChart3,
    },
    // {
    //   title: "Settings & Config",
    //   path: "/settings_configuration",
    //   icon: Settings,
    // },
    {
      title: "Support & Feedback",
      path: "/support_feedback",
      icon: HelpCircle,
    },
  ];

  const filteredItems = menuItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.children?.some((c) => c.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <aside
      className="h-full bg-white border-r border-slate-200/80 flex flex-col justify-between transition-all duration-300 select-none overflow-hidden"
      style={{ width: isOpen ? 250 : 68 }}
    >
      {/* Top Header & Search */}
      <div className="p-3 space-y-3 shrink-0">
        {isOpen ? (
          <>
            {/* Super Admin Badge */}
            <div className="bg-red-600 text-white px-3 py-2.5 rounded-xl flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-white/20 rounded-lg">
                  <Shield size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold leading-tight">Super Admin</div>
                  <div className="text-[10px] text-red-100">Platform Console</div>
                </div>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            {/* Quick Filter */}
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
              <input
                type="text"
                placeholder="Search navigation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:border-red-500 focus:bg-white outline-none transition"
              />
            </div>
          </>
        ) : (
          <div className="flex justify-center py-1">
            <div className="p-2 bg-red-600 text-white rounded-xl shadow-xs">
              <Shield size={18} />
            </div>
          </div>
        )}
      </div>

      {/* Navigation Links (Scrollable) */}
      <div className="flex-1 overflow-y-auto px-2 space-y-1 py-1 hide-scrollbar">
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const isParentActive =
            (item.path && location.pathname === item.path) ||
            item.children?.some((c) => location.pathname === c.path);
          const isSubmenuOpen = openSubmenu === item.title;

          if (item.children) {
            return (
              <div key={item.title} className="space-y-0.5">
                <button
                  type="button"
                  onClick={() =>
                    setOpenSubmenu(isSubmenuOpen ? null : item.title)
                  }
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition cursor-pointer ${
                    isParentActive
                      ? "bg-red-50 text-red-700 font-semibold"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                  title={item.title}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon size={16} className={isParentActive ? "text-red-600" : "text-slate-400"} />
                    {isOpen && <span className="truncate">{item.title}</span>}
                  </div>
                  {isOpen && (
                    <ChevronDown
                      size={14}
                      className={`text-slate-400 transition-transform duration-200 ${
                        isSubmenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {/* Submenu Items */}
                {isOpen && isSubmenuOpen && (
                  <div className="pl-6 pr-1 py-0.5 space-y-0.5 border-l-2 border-slate-100 ml-4">
                    {item.children.map((child) => {
                      const isChildActive = location.pathname === child.path;
                      const ChildIcon = child.icon;
                      return (
                        <Link
                          key={child.path}
                          to={child.path}
                          className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] font-medium transition ${
                            isChildActive
                              ? "bg-red-600 text-white font-semibold shadow-xs"
                              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                          }`}
                        >
                          <ChildIcon size={13} className={isChildActive ? "text-white" : "text-slate-400"} />
                          <span className="truncate">{child.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.title}
              to={item.path || "#"}
              className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition ${
                isActive
                  ? "bg-red-600 text-white font-semibold shadow-xs"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
              title={item.title}
            >
              <Icon size={16} className={isActive ? "text-white" : "text-slate-400"} />
              {isOpen && <span className="truncate">{item.title}</span>}
            </Link>
          );
        })}
      </div>

      {/* Bottom Telemetry Status */}
      {isOpen && (
        <div className="p-3 border-t border-slate-100 bg-slate-50/50 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Services Online</span>
            </div>
            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
              {health?.healthyServices ?? 13}/13
            </span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
