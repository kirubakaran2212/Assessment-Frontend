import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import {
  fetchPlatformMetrics,
  fetchSystemHealth,
} from "../../features/dashboard/dashboardSlice";
import {
  Building2,
  CheckCircle2,
  Users,
  DollarSign,
  Layers,
  Database,
  Activity,
  Server,
  RefreshCw,
  AlertTriangle,
  Clock,
  ShieldCheck,
  TrendingUp,
  Cpu,
} from "lucide-react";
import { Line, Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

export default function Dashboardpage() {
  const dispatch = useDispatch<AppDispatch>();
  const { metrics, health, loading, healthLoading } = useSelector(
    (state: RootState) => state.dashboard
  );

  const loadData = () => {
    dispatch(fetchPlatformMetrics());
    dispatch(fetchSystemHealth());
  };

  useEffect(() => {
    loadData();
  }, [dispatch]);

  // Growth Trend Chart Data
  const growthLabels = metrics?.tenantGrowth?.map((g) => g.month) || [];
  const growthValues = metrics?.tenantGrowth?.map((g) => g.tenants) || [];

  const lineChartData = {
    labels: growthLabels,
    datasets: [
      {
        label: "Tenants Created",
        data: growthValues,
        borderColor: "#dc2626",
        backgroundColor: "rgba(220, 38, 38, 0.08)",
        fill: true,
        tension: 0.35,
        pointRadius: 4,
        pointBackgroundColor: "#dc2626",
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0f172a",
        padding: 10,
        titleFont: { size: 12 },
        bodyFont: { size: 12 },
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 11 } } },
      y: {
        beginAtZero: true,
        grid: { color: "#f1f5f9" },
        ticks: { stepSize: 1, font: { size: 11 } },
      },
    },
  };

  // Plan Distribution Chart Data
  const planLabels = metrics?.planDistribution?.map((p) => p.plan) || [];
  const planCounts = metrics?.planDistribution?.map((p) => p.count) || [];

  const doughnutData = {
    labels: planLabels.length ? planLabels : ["No Plans"],
    datasets: [
      {
        data: planCounts.length ? planCounts : [1],
        backgroundColor: ["#dc2626", "#2563eb", "#16a34a", "#ca8a04", "#9333ea"],
        borderWidth: 0,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" as const, labels: { boxWidth: 12, font: { size: 11 } } },
    },
    cutout: "70%",
  };

  return (
    <div className="p-5 space-y-5 bg-slate-50/50 min-h-screen text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Activity className="text-red-600 w-5 h-5" /> Platform Operations Console
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time multi-tenant infrastructure, revenue analytics, and microservices health
          </p>
        </div>

        <button
          onClick={loadData}
          disabled={loading || healthLoading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-200 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Refresh Telemetry
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Total Tenants */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Tenants
            </span>
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <Building2 size={16} />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900">
              {loading ? "..." : metrics?.totalTenants ?? 0}
            </div>
            <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
              <span className="text-emerald-600 font-medium flex items-center gap-0.5">
                <CheckCircle2 size={12} /> {metrics?.activeTenants ?? 0} Active
              </span>
              <span>•</span>
              <span>{metrics?.trialTenants ?? 0} Trial</span>
            </div>
          </div>
        </div>

        {/* Monthly Recurring Revenue */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Monthly Revenue (MRR)
            </span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <DollarSign size={16} />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900">
              ${loading ? "..." : (metrics?.monthlyRevenue ?? 0).toLocaleString()}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Est. Annual: ${(metrics?.annualRevenue ?? 0).toLocaleString()}
            </div>
          </div>
        </div>

        {/* License Pool */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Allocated Licenses
            </span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Users size={16} />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900">
              {loading ? "..." : (metrics?.totalLicenses ?? 0).toLocaleString()}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Across {metrics?.activeTenants ?? 0} active organizations
            </div>
          </div>
        </div>

        {/* Multi-Tenant Databases */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Database Strategy
            </span>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <Database size={16} />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900">
              {loading ? "..." : `${metrics?.sharedDbTenants ?? 0} Shared`}
            </div>
            <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
              <span className="text-purple-600 font-medium">
                {metrics?.dedicatedDbTenants ?? 0} Dedicated
              </span>
              <span>• Supabase PostgreSQL 17</span>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Growth Trend */}
        <div className="lg:col-span-2 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp size={16} className="text-red-600" /> Tenant Growth & Onboarding Trend
            </h2>
            <span className="text-xs text-slate-400">Monthly Aggregation</span>
          </div>
          <div className="h-64 w-full">
            <Line data={lineChartData} options={lineChartOptions} />
          </div>
        </div>

        {/* Subscription Plan Distribution */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Layers size={16} className="text-red-600" /> Plan Distribution
            </h2>
            <span className="text-xs text-slate-400">Tiers</span>
          </div>
          <div className="h-56 w-full flex-1 relative flex items-center justify-center">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>
      </div>

      {/* Real System Health Monitoring */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Server size={16} className="text-red-600" />
            <h2 className="text-sm font-bold text-slate-900">
              Microservices & Infrastructure Telemetry
            </h2>
            <span
              className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${
                health?.overallStatus === "HEALTHY"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-amber-50 text-amber-700 border border-amber-200"
              }`}
            >
              {health?.overallStatus ?? "HEALTHY"}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Postgres (Supabase SSL)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Kafka Broker :9092
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Redis Cache :6379
            </span>
          </div>
        </div>

        {/* Microservices Health Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-1">
          {health?.services?.map((svc, i) => (
            <div
              key={i}
              className="p-2.5 rounded-lg border border-slate-100 bg-slate-50/60 hover:bg-slate-50 transition flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-800 truncate" title={svc.name}>
                  {svc.name.replace(" Service", "")}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    svc.status === "HEALTHY" ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                <span>Port {svc.port}</span>
                <span className="text-emerald-600 font-medium">{svc.latencyMs}ms</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
