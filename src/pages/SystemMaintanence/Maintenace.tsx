import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import {
  fetchMaintenanceState,
  updateMaintenanceState,
} from "../../features/system/systemSlice";
import { fetchSystemHealth } from "../../features/dashboard/dashboardSlice";
import {
  Wrench,
  Activity,
  Zap,
  Clock,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Power,
} from "lucide-react";
import SystemHealth from "../../components/SystemMaintenace/SystemHealth";
import BackgroundJobs from "../../components/SystemMaintenace/BackgroundJobs";
import MaintenanceWindows from "../../components/SystemMaintenace/MaintenanceWindows";
import { toast } from "react-toastify";

export default function Maintenace() {
  const dispatch = useDispatch<AppDispatch>();
  const { maintenance } = useSelector((state: RootState) => state.system);
  const { health, healthLoading } = useSelector(
    (state: RootState) => state.dashboard
  );

  const [currentTab, setCurrentTab] = useState("System Health");

  const tabs = [
    { tab: "System Health", label: "System Health & Telemetry", icon: Activity },
    { tab: "Background Jobs", label: "Kafka & Worker Streams", icon: Zap },
    { tab: "Maintenance Windows", label: "Maintenance Windows", icon: Clock },
  ];

  useEffect(() => {
    dispatch(fetchMaintenanceState());
    dispatch(fetchSystemHealth());
  }, [dispatch]);

  const handleToggleMaintenance = async () => {
    const nextState = !maintenance?.isActive;
    try {
      await dispatch(
        updateMaintenanceState({
          isActive: nextState,
          message: nextState
            ? "Platform undergoing scheduled maintenance. Services will resume shortly."
            : "Platform maintenance ended.",
        })
      ).unwrap();

      toast.success(
        `Maintenance mode ${nextState ? "Enabled" : "Disabled"}`
      );
    } catch (err: any) {
      toast.error(err || "Failed to update maintenance mode");
    }
  };

  const renderComponent = () => {
    switch (currentTab) {
      case "System Health":
        return <SystemHealth />;
      case "Background Jobs":
        return <BackgroundJobs />;
      case "Maintenance Windows":
        return <MaintenanceWindows />;
      default:
        return <SystemHealth />;
    }
  };

  return (
    <div className="p-5 space-y-5 bg-slate-50/50 min-h-screen text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Wrench className="text-red-600 w-5 h-5" /> Platform System Maintenance
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time infrastructure health, background worker orchestration, and maintenance windows
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(fetchSystemHealth())}
            disabled={healthLoading}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-200 cursor-pointer"
          >
            <RefreshCw size={13} className={healthLoading ? "animate-spin" : ""} /> Refresh
          </button>

          <button
            onClick={handleToggleMaintenance}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition shadow-xs cursor-pointer ${
              maintenance?.isActive
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-slate-900 hover:bg-slate-800 text-white"
            }`}
          >
            <Power size={14} />
            {maintenance?.isActive ? "Exit Maintenance Mode" : "Enable Maintenance Mode"}
          </button>
        </div>
      </div>

      {/* Maintenance Mode Alert Banner */}
      {maintenance?.isActive && (
        <div className="p-4 rounded-xl border border-red-300 bg-red-50 text-red-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-600 text-white rounded-lg">
              <AlertTriangle size={18} />
            </div>
            <div>
              <div className="text-xs font-bold">Platform Maintenance Mode is Active</div>
              <div className="text-[11px] text-red-700 mt-0.5">
                {maintenance?.message || "Standard tenant operations are paused during maintenance."}
              </div>
            </div>
          </div>

          <button
            onClick={handleToggleMaintenance}
            className="px-3 py-1 text-xs font-medium bg-white text-red-700 border border-red-200 rounded-md hover:bg-red-50 shadow-xs cursor-pointer"
          >
            Disable Maintenance
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.tab;
          return (
            <button
              key={tab.tab}
              onClick={() => setCurrentTab(tab.tab)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
                isActive
                  ? "bg-red-50 text-red-700 border border-red-200 font-semibold"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon size={14} className={isActive ? "text-red-600" : "text-slate-400"} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div>{renderComponent()}</div>
    </div>
  );
}
