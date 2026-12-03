import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import {
  fetchSubscriptionPlans,
  fetchPlatformFeatures,
  createSubscriptionPlan,
  updateSubscriptionPlan,
  deleteSubscriptionPlan,
  type SubscriptionPlan,
} from "../../features/subscriptions/subscriptionSlice";
import SuperAdminClient from "../../api";
import {
  Plus,
  Layers,
  CheckCircle2,
  XCircle,
  Edit2,
  Trash2,
  DollarSign,
  ShieldCheck,
  RefreshCw,
  X,
  CreditCard,
  Building2,
  Sparkles,
  Search,
  Filter,
  ArrowDownLeft,
  AlertCircle,
  Check,
  Receipt,
  RotateCcw,
} from "lucide-react";
import { toast } from "react-toastify";

export default function SubscriptionBilling() {
  const dispatch = useDispatch<AppDispatch>();
  const { plans, features, loading } = useSelector(
    (state: RootState) => state.subscription
  );
  const { metrics } = useSelector((state: RootState) => state.dashboard);

  const [activeTab, setActiveTab] = useState<"plans" | "billing" | "transactions">("plans");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<SubscriptionPlan | null>(null);
  const [deletingPlanId, setDeletingPlanId] = useState<string | null>(null);

  // Form State
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [currency, setCurrency] = useState("USD");
  const [description, setDescription] = useState("");

  // Platform Payments & Telemetry State
  const [platformTx, setPlatformTx] = useState<any[]>([]);
  const [txTotal, setTxTotal] = useState(0);
  const [txLoading, setTxLoading] = useState(false);
  const [txSearch, setTxSearch] = useState("");
  const [txStatusFilter, setTxStatusFilter] = useState("ALL");
  const [txGatewayFilter, setTxGatewayFilter] = useState("ALL");
  const [txPage, setTxPage] = useState(1);
  const [stats, setStats] = useState<any>(null);

  // Refund Modal State
  const [refundModalOpen, setRefundModalOpen] = useState(false);
  const [refundTx, setRefundTx] = useState<any>(null);
  const [refundReason, setRefundReason] = useState("");
  const [refunding, setRefunding] = useState(false);

  const loadData = () => {
    dispatch(fetchSubscriptionPlans());
    dispatch(fetchPlatformFeatures());
  };

  const loadTransactions = async () => {
    try {
      setTxLoading(true);
      const [txRes, statsRes] = await Promise.all([
        SuperAdminClient.payment.getTransactions({
          status: txStatusFilter,
          gateway: txGatewayFilter,
          search: txSearch,
          page: txPage,
          limit: 10,
        }).catch(() => null),
        SuperAdminClient.payment.getStats().catch(() => null),
      ]);

      if (txRes?.data?.items) {
        setPlatformTx(txRes.data.items);
        setTxTotal(txRes.data.total || 0);
      } else if (txRes?.items) {
        setPlatformTx(txRes.items);
        setTxTotal(txRes.total || 0);
      }

      if (statsRes?.data) {
        setStats(statsRes.data);
      } else if (statsRes) {
        setStats(statsRes);
      }
    } catch (err) {
      console.error("Failed to load platform transactions:", err);
    } finally {
      setTxLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [dispatch]);

  useEffect(() => {
    if (activeTab === "transactions" || activeTab === "billing") {
      loadTransactions();
    }
  }, [activeTab, txStatusFilter, txGatewayFilter, txPage]);

  const handleOpenCreate = () => {
    setCode("");
    setName("");
    setPrice(0);
    setCurrency("USD");
    setDescription("");
    setEditingPlan(null);
    setIsCreateOpen(true);
  };

  const handleOpenEdit = (p: SubscriptionPlan) => {
    setEditingPlan(p);
    setCode(p.code);
    setName(p.name || p.code);
    setPrice(p.price);
    setCurrency(p.currency);
    setDescription(p.description || "");
    setIsCreateOpen(true);
  };

  const handleSavePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      toast.error("Plan Code is required");
      return;
    }

    try {
      if (editingPlan) {
        await dispatch(
          updateSubscriptionPlan({
            planId: editingPlan.id,
            data: { name, price: Number(price), currency, description },
          })
        ).unwrap();
        toast.success("Plan updated successfully");
      } else {
        await dispatch(
          createSubscriptionPlan({
            code: code.toUpperCase().replace(/\s+/g, "_"),
            name: name || code,
            price: Number(price),
            currency,
            description,
          })
        ).unwrap();
        toast.success("Subscription plan created successfully");
      }
      setIsCreateOpen(false);
    } catch (err: any) {
      toast.error(err || "Operation failed");
    }
  };

  const confirmDeletePlan = async () => {
    if (!deletingPlanId) return;
    try {
      await dispatch(deleteSubscriptionPlan(deletingPlanId)).unwrap();
      toast.success("Plan deleted successfully");
      setDeletingPlanId(null);
    } catch (err: any) {
      toast.error(err || "Failed to delete plan");
    }
  };

  const handleProcessRefund = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refundTx) return;
    try {
      setRefunding(true);
      await SuperAdminClient.payment.refund(refundTx.id, refundReason);
      toast.success(`Transaction ${refundTx.invoice_number} refunded successfully`);
      setRefundModalOpen(false);
      setRefundTx(null);
      setRefundReason("");
      loadTransactions();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err?.message || "Failed to refund transaction");
    } finally {
      setRefunding(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "SUCCESS":
      case "ACTIVE":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 size={12} />
            Success
          </span>
        );
      case "PENDING":
      case "INITIATED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            Pending
          </span>
        );
      case "REFUNDED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
            <RotateCcw size={12} />
            Refunded
          </span>
        );
      case "FAILED":
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertCircle size={12} />
            {status}
          </span>
        );
    }
  };

  return (
    <div className="p-5 space-y-5 bg-slate-50/50 min-h-screen text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Layers className="text-red-600 w-5 h-5" /> Subscription & Plan Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              loadData();
              loadTransactions();
            }}
            disabled={loading || txLoading}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-200 cursor-pointer"
          >
            <RefreshCw size={13} className={loading || txLoading ? "animate-spin" : ""} /> Refresh
          </button>

          {activeTab === "plans" && (
            <button
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-sm cursor-pointer"
            >
              <Plus size={14} /> New Subscription Plan
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab("plans")}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
            activeTab === "plans"
              ? "bg-red-50 text-red-700 border border-red-200 font-semibold"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Subscription Tiers & Features
        </button>
        <button
          onClick={() => setActiveTab("billing")}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
            activeTab === "billing"
              ? "bg-red-50 text-red-700 border border-red-200 font-semibold"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Billing & MRR Overview
        </button>
        <button
          onClick={() => setActiveTab("transactions")}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
            activeTab === "transactions"
              ? "bg-red-50 text-red-700 border border-red-200 font-semibold"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Transactions & Invoices
        </button>
      </div>

      {/* TAB 1: Subscription Tiers & Features */}
      {activeTab === "plans" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.length === 0 && !loading && (
            <div className="col-span-full bg-white p-8 rounded-xl border border-slate-200 text-center space-y-3">
              <Layers size={32} className="mx-auto text-slate-300" />
              <h3 className="text-sm font-semibold text-slate-700">No Subscription Plans Configured</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Create subscription tiers to enable tenant onboarding with feature gating.
              </p>
              <button
                onClick={handleOpenCreate}
                className="px-3 py-1.5 text-xs font-medium bg-red-600 text-white rounded-lg"
              >
                Create First Plan
              </button>
            </div>
          )}

          {plans.map((p) => {
            const version = p.versions?.[0];
            const planFeatures = version?.features || [];

            return (
              <div
                key={p.id}
                className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-4.5 flex flex-col justify-between hover:border-slate-300 transition"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                      {p.code}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="p-1 text-slate-400 hover:text-slate-700 rounded"
                        title="Edit Plan"
                      >
                        <Edit2 size={13} />
                      </button>
                      <button
                        onClick={() => setDeletingPlanId(p.id)}
                        className="p-1 text-slate-400 hover:text-red-600 rounded"
                        title="Delete Plan"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mt-1">{p.name || p.code}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{p.description || "Core HR plan"}</p>

                  <div className="mt-4 pb-3 border-b border-slate-100 flex items-baseline gap-1">
                    <span className="text-2xl font-extrabold text-slate-900">${p.price}</span>
                    <span className="text-xs text-slate-400">/ {p.currency} month</span>
                  </div>

                  {/* Attached Features List */}
                  <div className="mt-3 space-y-1.5">
                    <span className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider block mb-1">
                      Features & Limits
                    </span>
                    {planFeatures.length === 0 ? (
                      <span className="text-xs text-slate-400 italic">Default standard access</span>
                    ) : (
                      planFeatures.slice(0, 6).map((pf, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs text-slate-600">
                          <span className="flex items-center gap-1.5 truncate">
                            <CheckCircle2 size={12} className="text-emerald-600 shrink-0" />
                            {pf.feature?.code?.replace(/_/g, " ")}
                          </span>
                          <span className="text-[11px] font-medium text-slate-400">
                            {pf.limit_value !== null ? `${pf.limit_value}` : "Yes"}
                          </span>
                        </div>
                      ))
                    )}
                    {planFeatures.length > 6 && (
                      <span className="text-[10px] text-slate-400 font-medium block pt-1">
                        + {planFeatures.length - 6} additional features
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Version {version?.version || 1}</span>
                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 rounded-full">
                    Active
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: Billing & MRR Overview */}
      {activeTab === "billing" && (
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <DollarSign size={16} className="text-emerald-600" /> Platform Recurring Revenue Telemetry
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Real-time financial telemetry derived from authoritative Payment Service ledger
              </p>
            </div>
            <span className="px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg">
              Live Gateway Sync
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs text-slate-500 font-medium">Monthly Recurring Revenue (MRR)</span>
              <div className="text-2xl font-bold text-slate-900 mt-1">
                ${(stats?.mrr ?? metrics?.monthlyRevenue ?? 0).toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-400 mt-0.5 block">Last 30-day verified intake</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs text-slate-500 font-medium">Annualized Run-Rate (ARR)</span>
              <div className="text-2xl font-bold text-slate-900 mt-1">
                ${(stats?.arr ?? metrics?.annualRevenue ?? 0).toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-400 mt-0.5 block">Projected 12-month run rate</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs text-slate-500 font-medium">Active Paying Organizations</span>
              <div className="text-2xl font-bold text-slate-900 mt-1">
                {stats?.activePayingTenants ?? metrics?.activeTenants ?? 0}
              </div>
              <span className="text-[11px] text-slate-400 mt-0.5 block">Tenants with active billing</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs text-slate-500 font-medium">Payment Success Rate</span>
              <div className="text-2xl font-bold text-emerald-600 mt-1">
                {stats?.successRate !== undefined ? `${stats.successRate}%` : "100%"}
              </div>
              <span className="text-[11px] text-slate-400 mt-0.5 block">Gateway transaction integrity</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs">
              <span className="text-slate-600 font-medium">Total Lifetime Revenue</span>
              <span className="font-bold text-slate-900">${(stats?.totalRevenue ?? 0).toLocaleString()}</span>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs">
              <span className="text-slate-600 font-medium">Total Transactions</span>
              <span className="font-bold text-slate-900">{stats?.totalTransactions ?? 0}</span>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs">
              <span className="text-slate-600 font-medium">Refunded Transactions</span>
              <span className="font-bold text-purple-700">{stats?.refundedTransactions ?? 0}</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Transactions & Invoices */}
      {activeTab === "transactions" && (
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Receipt size={16} className="text-red-600" /> Platform Transaction History
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Authoritative transaction audit log across all tenants, gateways, and checkout intents
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search invoice or tenant..."
                  value={txSearch}
                  onChange={(e) => {
                    setTxSearch(e.target.value);
                    setTxPage(1);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") loadTransactions();
                  }}
                  className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-red-500"
                />
              </div>

              <select
                value={txStatusFilter}
                onChange={(e) => {
                  setTxStatusFilter(e.target.value);
                  setTxPage(1);
                }}
                className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-700"
              >
                <option value="ALL">All Statuses</option>
                <option value="SUCCESS">Success</option>
                <option value="PENDING">Pending</option>
                <option value="FAILED">Failed</option>
                <option value="REFUNDED">Refunded</option>
              </select>

              <select
                value={txGatewayFilter}
                onChange={(e) => {
                  setTxGatewayFilter(e.target.value);
                  setTxPage(1);
                }}
                className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-700"
              >
                <option value="ALL">All Gateways</option>
                <option value="STRIPE">Stripe</option>
                <option value="RAZORPAY">Razorpay</option>
                <option value="PAYPAL">PayPal</option>
              </select>
            </div>
          </div>

          {platformTx.length === 0 ? (
            <div className="py-12 text-center rounded-xl bg-slate-50/50 border border-dashed border-slate-200">
              <Receipt size={32} className="mx-auto text-slate-300 mb-2" />
              <p className="text-xs font-semibold text-slate-700">No transactions recorded yet</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Transactions will appear automatically as tenants subscribe or renew plans.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Invoice #</th>
                    <th className="px-4 py-2.5 font-semibold">Tenant</th>
                    <th className="px-4 py-2.5 font-semibold">Customer</th>
                    <th className="px-4 py-2.5 font-semibold">Plan</th>
                    <th className="px-4 py-2.5 font-semibold">Gateway</th>
                    <th className="px-4 py-2.5 font-semibold">Amount</th>
                    <th className="px-4 py-2.5 font-semibold">Status</th>
                    <th className="px-4 py-2.5 font-semibold">Date</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {platformTx.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50/60 transition">
                      <td className="px-4 py-3 font-mono font-medium text-slate-900">
                        {tx.invoice_number}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-slate-600">
                        {tx.tenant_id}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        <div>{tx.customer_name}</div>
                        <div className="text-[10px] text-slate-400">{tx.customer_email}</div>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{tx.plan_name}</td>
                      <td className="px-4 py-3 text-slate-600 uppercase font-medium">
                        {tx.gateway}
                      </td>
                      <td className="px-4 py-3 font-bold text-slate-900">
                        ${tx.amount} {tx.currency}
                      </td>
                      <td className="px-4 py-3">{getStatusBadge(tx.status)}</td>
                      <td className="px-4 py-3 text-slate-500">
                        {new Date(tx.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {tx.status === "SUCCESS" && (
                          <button
                            onClick={() => {
                              setRefundTx(tx);
                              setRefundReason("");
                              setRefundModalOpen(true);
                            }}
                            className="px-2.5 py-1 text-[11px] font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-md cursor-pointer transition"
                          >
                            Refund
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Modal: Create/Edit Plan */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/60">
              <h3 className="text-sm font-bold text-slate-900">
                {editingPlan ? "Edit Subscription Plan" : "Create Subscription Plan"}
              </h3>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSavePlan} className="p-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Plan Code</label>
                <input
                  type="text"
                  required
                  disabled={!!editingPlan}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. ENTERPRISE_PLUS"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none uppercase"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Display Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Enterprise Plus Tier"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Monthly Price</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Currency</label>
                  <input
                    type="text"
                    required
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summary of modules and capabilities provided"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-md transition shadow-xs cursor-pointer"
                >
                  {editingPlan ? "Save Changes" : "Create Plan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Process Refund */}
      {refundModalOpen && refundTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden space-y-4 p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                Process Transaction Refund
              </h3>
              <button
                onClick={() => setRefundModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-3 bg-purple-50 rounded-lg border border-purple-100 text-xs text-purple-900 space-y-1">
              <div className="font-bold">Invoice: {refundTx.invoice_number}</div>
              <div>Tenant: <span className="font-mono">{refundTx.tenant_id}</span></div>
              <div>Amount to Refund: <span className="font-bold">${refundTx.amount} {refundTx.currency}</span></div>
            </div>

            <form onSubmit={handleProcessRefund} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Reason for Refund
                </label>
                <input
                  type="text"
                  required
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  placeholder="e.g. Plan downgrade adjustment or customer request"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md outline-none focus:border-red-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRefundModalOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={refunding}
                  className="px-4 py-1.5 text-xs font-medium bg-purple-700 hover:bg-purple-800 text-white rounded-md transition shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  {refunding && <RefreshCw size={12} className="animate-spin" />}
                  {refunding ? "Refunding..." : "Confirm Refund"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Delete Plan Confirmation */}
      {deletingPlanId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm border border-slate-200 p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900">
              Confirm Plan Deletion
            </h3>
            <p className="text-xs text-slate-600">
              Are you sure you want to delete this subscription plan? Existing tenants with this plan will retain their tier until migration.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeletingPlanId(null)}
                className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md border border-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeletePlan}
                className="px-3.5 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-md transition shadow-xs"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
