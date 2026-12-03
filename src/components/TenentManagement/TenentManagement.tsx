import React, { useState, useEffect, useCallback } from "react";
import {
  Search,
  MoreVertical,
  Plus,
  SlidersHorizontal,
  Database,
  Server,
  Building2,
  Users,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Eye,
  Trash2,
  Power,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  fetchTenants,
  fetchTenantStats,
  toggleTenantStatus,
  deleteTenant,
} from "../../features/tenant/tenantThunks";
import {
  selectTenants,
  selectTenantStats,
  selectTenantsLoading,
  selectTenantStatsLoading,
  selectTenantTotal,
  selectTenantPagination,
} from "../../features/tenant/tenantSelectors";
import type { TenantItem } from "../../features/tenant/tenantTypes";
import AddNewTenantModal from "./AddNewTenantModal";
import { COLORS, FONTS } from "../../constant";
import { toast } from "react-toastify";

const STATUS_COLORS: Record<string, string> = {
  Active: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  Trial: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  Suspended: "bg-rose-500/10 text-rose-600 border-rose-500/20",
  Inactive: "bg-gray-100 text-gray-600 border-gray-200",
};

const PLAN_COLORS: Record<string, string> = {
  Enterprise: "text-purple-600 bg-purple-500/10 border-purple-500/20",
  Business: "text-teal-600 bg-teal-500/10 border-teal-500/20",
  Professional: "text-blue-600 bg-blue-500/10 border-blue-500/20",
  Trial: "text-amber-600 bg-amber-500/10 border-amber-500/20",
};

const TenantManagement: React.FC = () => {
  const dispatch = useAppDispatch();

  // Redux State
  const tenants: TenantItem[] = useAppSelector(selectTenants);
  const stats = useAppSelector(selectTenantStats);
  const loading = useAppSelector(selectTenantsLoading);
  const statsLoading = useAppSelector(selectTenantStatsLoading);
  const total = useAppSelector(selectTenantTotal);
  const pagination = useAppSelector(selectTenantPagination);

  // Local Filter & Search State
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dbStrategyFilter, setDbStrategyFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  // Modals & Menu
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedTenant, setSelectedTenant] = useState<TenantItem | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [actionMenuId, setActionMenuId] = useState<string | null>(null);

  const loadData = useCallback(() => {
    dispatch(
      fetchTenants({
        page,
        limit,
        search: search.trim() || undefined,
        status: statusFilter !== "all" ? statusFilter : undefined,
        dbStrategy: dbStrategyFilter !== "all" ? dbStrategyFilter : undefined,
      })
    );
  }, [dispatch, page, limit, search, statusFilter, dbStrategyFilter]);

  useEffect(() => {
    loadData();
    dispatch(fetchTenantStats());
  }, [loadData, dispatch]);

  const handleToggleStatus = async (tenant: TenantItem) => {
    const nextStatus = !tenant.is_active;
    try {
      await dispatch(
        toggleTenantStatus({ tenantId: tenant.id, isActive: nextStatus })
      ).unwrap();
      toast.success(
        `Tenant "${tenant.company_name}" is now ${nextStatus ? "Active" : "Suspended"}`
      );
      setActionMenuId(null);
    } catch (err: any) {
      toast.error(err || "Failed to update tenant status");
    }
  };

  const handleDelete = async (tenant: TenantItem) => {
    if (
      window.confirm(
        `Are you sure you want to archive/deactivate tenant "${tenant.company_name}"?`
      )
    ) {
      try {
        await dispatch(deleteTenant(tenant.id)).unwrap();
        toast.success(`Tenant "${tenant.company_name}" archived successfully`);
        setActionMenuId(null);
      } catch (err: any) {
        toast.error(err || "Failed to archive tenant");
      }
    }
  };

  const summaryCards = [
    {
      title: "Total Tenants",
      value: stats?.totalTenants ?? (tenants.length || 0),
      label: "Registered Organizations",
      icon: <Building2 className="w-5 h-5 text-purple-600" />,
      iconBg: "bg-purple-50",
    },
    {
      title: "Active Tenants",
      value: stats?.activeTenants ?? 0,
      label: "Operational Instances",
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      iconBg: "bg-emerald-50",
    },
    {
      title: "Dedicated DBs",
      value: stats?.dedicatedDbTenants ?? 0,
      label: "Separate Tenant Databases",
      icon: <Server className="w-5 h-5 text-blue-600" />,
      iconBg: "bg-blue-50",
    },
    {
      title: "Total Licenses",
      value: stats?.totalLicenses ?? 0,
      label: "Allocated User Seats",
      icon: <Users className="w-5 h-5 text-amber-600" />,
      iconBg: "bg-amber-50",
    },
  ];

  return (
    <div className="p-4 md:p-6 bg-[#F8FAFC] min-h-screen space-y-6 text-gray-800">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight" style={{ ...FONTS.head1 }}>
            Tenant & Organization Management
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage multi-tenant isolation strategies, database provisioning, and enterprise plans
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-bold transition shadow-sm cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Tenant</span>
        </button>
      </div>

      {/* 2. Summary Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center justify-between transition hover:shadow-sm"
          >
            <div>
              <p className="text-xs font-medium text-gray-500">{card.title}</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">
                {statsLoading ? "—" : card.value}
              </h3>
              <p className="text-[11px] text-gray-400 mt-0.5">{card.label}</p>
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.iconBg}`}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* 3. Search & Filter Bar */}
      <div className="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search tenant name, code, domain, email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-8 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-black"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended / Inactive</option>
          </select>

          {/* Database Strategy Filter */}
          <select
            value={dbStrategyFilter}
            onChange={(e) => {
              setDbStrategyFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 outline-none cursor-pointer"
          >
            <option value="all">All DB Strategies</option>
            <option value="SHARED">Shared Database</option>
            <option value="DEDICATED">Dedicated Database</option>
          </select>
        </div>
      </div>

      {/* 4. Main Tenants Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="p-8 space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-10 bg-gray-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/70 text-xs font-bold text-gray-700">
                  <th className="py-3 px-4">Organization</th>
                  <th className="py-3 px-4">Tenant Code</th>
                  <th className="py-3 px-4">Domain</th>
                  <th className="py-3 px-4">Database Strategy</th>
                  <th className="py-3 px-4">Plan & Licenses</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Created Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {tenants.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-gray-400 font-medium">
                      <Building2 className="w-8 h-8 opacity-30 mx-auto mb-2 text-gray-400" />
                      No tenants found for this filter criteria.
                    </td>
                  </tr>
                ) : (
                  tenants.map((t) => {
                    const isDedicated = t.db_strategy === "DEDICATED";
                    const isTrial = (t.plan || "").toLowerCase() === "trial";
                    const statusLabel = t.is_active ? (isTrial ? "Trial" : "Active") : "Suspended";
                    const statusClass = STATUS_COLORS[statusLabel] || STATUS_COLORS.Active;
                    const planClass = PLAN_COLORS[t.plan] || PLAN_COLORS.Professional;

                    return (
                      <tr key={t.id} className="hover:bg-gray-50/60 transition">
                        {/* Organization */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-black text-white font-bold flex items-center justify-center text-xs shrink-0">
                              {(t.company_name || t.tenant_name || "T")[0].toUpperCase()}
                            </div>
                            <div>
                              <span className="font-bold text-gray-900 block leading-tight">
                                {t.company_name || t.tenant_name}
                              </span>
                              <span className="text-[11px] text-gray-400 block">
                                {t.company_email}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Tenant Code */}
                        <td className="py-3.5 px-4 font-mono font-bold text-gray-700">
                          {t.tenant_code}
                        </td>

                        {/* Domain */}
                        <td className="py-3.5 px-4 font-medium text-gray-600">
                          <div className="flex items-center gap-1">
                            <span>{t.domain}</span>
                            <span className="text-gray-400 text-[10px]">.hrms.com</span>
                          </div>
                        </td>

                        {/* Database Strategy */}
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                              isDedicated
                                ? "bg-purple-500/10 text-purple-700 border-purple-200"
                                : "bg-teal-500/10 text-teal-700 border-teal-200"
                            }`}
                          >
                            {isDedicated ? (
                              <Server className="w-3 h-3 text-purple-600" />
                            ) : (
                              <Database className="w-3 h-3 text-teal-600" />
                            )}
                            <span>{isDedicated ? "Dedicated DB" : "Shared DB"}</span>
                          </span>
                        </td>

                        {/* Plan & Licenses */}
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold border mr-2 ${planClass}`}
                          >
                            {t.plan || "Professional"}
                          </span>
                          <span className="text-[11px] text-gray-500 font-medium">
                            {t.licenses || 50} seats
                          </span>
                        </td>

                        {/* Status */}
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold border ${statusClass}`}
                          >
                            {statusLabel}
                          </span>
                        </td>

                        {/* Created Date */}
                        <td className="py-3.5 px-4 text-gray-500 text-[11px]">
                          {t.created_at
                            ? new Date(t.created_at).toLocaleDateString()
                            : "—"}
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-right relative">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedTenant(t);
                                setIsViewModalOpen(true);
                              }}
                              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition cursor-pointer"
                              title="View Details"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleStatus(t)}
                              className={`p-1.5 rounded-lg transition cursor-pointer ${
                                t.is_active
                                  ? "hover:bg-rose-50 text-gray-400 hover:text-rose-600"
                                  : "hover:bg-emerald-50 text-gray-400 hover:text-emerald-600"
                              }`}
                              title={t.is_active ? "Suspend Tenant" : "Activate Tenant"}
                            >
                              <Power className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete(t)}
                              className="p-1.5 rounded-lg hover:bg-rose-50 text-gray-400 hover:text-rose-600 transition cursor-pointer"
                              title="Archive Tenant"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <div>
            Showing <strong>{tenants.length}</strong> of <strong>{total}</strong> tenants
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-semibold text-gray-700">
              Page {page} of {pagination.totalPages || 1}
            </span>
            <button
              disabled={page >= pagination.totalPages}
              onClick={() => setPage(page + 1)}
              className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Add New Tenant Modal */}
      <AddNewTenantModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />

      {/* View Tenant Details Modal */}
      {isViewModalOpen && selectedTenant && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-black text-white font-bold flex items-center justify-center text-xs">
                  {(selectedTenant.company_name || "T")[0].toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-900">{selectedTenant.company_name}</h3>
                  <p className="text-[11px] text-gray-400">Code: {selectedTenant.tenant_code}</p>
                </div>
              </div>
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="w-7 h-7 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-400 block text-[10px]">Database Strategy</span>
                <span className="font-bold text-gray-900">
                  {selectedTenant.db_strategy === "DEDICATED" ? "Dedicated Database" : "Shared Database"}
                </span>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-400 block text-[10px]">Database Name</span>
                <span className="font-mono font-bold text-gray-900 truncate block">
                  {selectedTenant.database_name || "hrms_pg_db"}
                </span>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-400 block text-[10px]">Subscription Plan</span>
                <span className="font-bold text-gray-900">{selectedTenant.plan || "Professional"}</span>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-400 block text-[10px]">Allocated Licenses</span>
                <span className="font-bold text-gray-900">{selectedTenant.licenses || 50} seats</span>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-400 block text-[10px]">Company Email</span>
                <span className="font-semibold text-gray-900 truncate block">{selectedTenant.company_email}</span>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-400 block text-[10px]">Phone Number</span>
                <span className="font-semibold text-gray-900">{selectedTenant.company_phone || "—"}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-end">
              <button
                type="button"
                onClick={() => setIsViewModalOpen(false)}
                className="px-4 py-2 bg-black text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TenantManagement;
