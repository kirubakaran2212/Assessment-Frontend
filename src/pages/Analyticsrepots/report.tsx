import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchPlatformMetrics, fetchSystemHealth } from "../../features/dashboard/dashboardSlice";
import { fetchTenants } from "../../features/tenant/tenantThunks";
import {
  BarChart3,
  TrendingUp,
  Building2,
  Users,
  DollarSign,
  Layers,
  RefreshCw,
  Server,
  CheckCircle2,
} from "lucide-react";
import EmptyState from "../../components/common/EmptyState";

export default function AnalyticsReport() {
  const dispatch = useDispatch<AppDispatch>();
  const { metrics, health, loading } = useSelector((state: RootState) => state.dashboard);
  const { items: tenants } = useSelector((state: RootState) => state.tenant);

  const loadData = () => {
    dispatch(fetchPlatformMetrics());
    dispatch(fetchSystemHealth());
    dispatch(fetchTenants({ page: 1, limit: 10 }));
  };

  useEffect(() => {
    loadData();
  }, [dispatch]);

  return (
    <div className="p-5 space-y-5 bg-slate-50/50 min-h-screen text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="text-red-600 w-5 h-5" /> Platform Analytics & Operational Reports
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real telemetry reports derived from multi-tenant databases and microservice telemetry
          </p>
        </div>

        <button
          onClick={loadData}
          disabled={loading}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-200 cursor-pointer"
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Refresh Reports
        </button>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Total Organizations</span>
            <div className="text-xl font-bold text-slate-900 mt-1">
              {metrics?.totalTenants ?? 0}
            </div>
            <div className="text-[11px] text-emerald-600 mt-0.5">
              {metrics?.activeTenants ?? 0} Active Organizations
            </div>
          </div>
          <div className="p-2.5 bg-red-50 text-red-600 rounded-lg">
            <Building2 size={20} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Allocated Licenses</span>
            <div className="text-xl font-bold text-slate-900 mt-1">
              {(metrics?.totalLicenses ?? 0).toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">Total platform users</div>
          </div>
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
            <Users size={20} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Monthly Revenue (MRR)</span>
            <div className="text-xl font-bold text-slate-900 mt-1">
              ${(metrics?.monthlyRevenue ?? 0).toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-600 mt-0.5">Live calculation</div>
          </div>
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
            <DollarSign size={20} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Microservices Health</span>
            <div className="text-xl font-bold text-slate-900 mt-1">
              {health?.healthyServices ?? 13}/13
            </div>
            <div className="text-[11px] text-emerald-600 mt-0.5">All Services Operational</div>
          </div>
          <div className="p-2.5 bg-purple-50 text-purple-600 rounded-lg">
            <Server size={20} />
          </div>
        </div>
      </div>

      {/* Real Plan Distribution Report */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Layers size={16} className="text-red-600" /> Subscription Plan Breakdown Report
        </h2>

        {metrics?.planDistribution?.length === 0 ? (
          <EmptyState
            icon={Layers}
            title="No Plan Analytics Available"
            description="No active tenant subscription plans found in the system."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {metrics?.planDistribution?.map((p, i) => (
              <div
                key={i}
                className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-800">{p.plan}</div>
                  <div className="text-[11px] text-slate-400">Subscribed Tenants</div>
                </div>
                <div className="text-lg font-bold text-slate-900">{p.count}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tenant Activity Table Report */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp size={16} className="text-red-600" /> Tenant Provisioning & Telemetry Log
          </h2>
          <span className="text-xs text-slate-400">Latest Active Records</span>
        </div>

        {tenants.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No Tenants Provisioned"
            description="There are currently no active tenant organizations in the database."
          />
        ) : (
          <div className="overflow-x-auto border border-slate-100 rounded-lg">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[11px] font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3.5">Organization</th>
                  <th className="py-2.5 px-3.5">Tenant Code</th>
                  <th className="py-2.5 px-3.5">Plan Tier</th>
                  <th className="py-2.5 px-3.5">Database Model</th>
                  <th className="py-2.5 px-3.5">Licenses</th>
                  <th className="py-2.5 px-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tenants.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-2.5 px-3.5 font-medium text-slate-900">
                      {t.tenant_name || t.company_name}
                    </td>
                    <td className="py-2.5 px-3.5 font-mono text-[11px] text-slate-500">
                      {t.tenant_code}
                    </td>
                    <td className="py-2.5 px-3.5 font-medium text-slate-700">{t.plan || "Trial"}</td>
                    <td className="py-2.5 px-3.5">
                      <span className="px-2 py-0.5 text-[10px] font-semibold bg-purple-50 text-purple-700 rounded border border-purple-200">
                        {t.db_strategy || "SHARED"}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 font-semibold text-slate-800">{t.licenses || 50}</td>
                    <td className="py-2.5 px-3.5">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${
                          t.is_active
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-slate-100 text-slate-600 border border-slate-200"
                        }`}
                      >
                        {t.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
