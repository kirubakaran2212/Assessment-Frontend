import React, { useState } from "react";
import {
  HelpCircle,
  MessageSquare,
  Users,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  RefreshCw,
  X,
} from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { toast } from "react-toastify";

interface TicketItem {
  id: string;
  ticketCode: string;
  tenantName: string;
  subject: string;
  category: string;
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  created_at: string;
}

export default function Support_Feedback() {
  const [activeTab, setActiveTab] = useState("Support Tickets");
  const [search, setSearch] = useState("");
  const [tickets, setTickets] = useState<TicketItem[]>([]);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Form State
  const [tenantName, setTenantName] = useState("");
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("General Support");
  const [priority, setPriority] = useState<"LOW" | "MEDIUM" | "HIGH" | "URGENT">("MEDIUM");

  const openTicketsCount = tickets.filter((t) => t.status === "OPEN" || t.status === "IN_PROGRESS").length;
  const resolvedTicketsCount = tickets.filter((t) => t.status === "RESOLVED").length;

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !tenantName.trim()) {
      toast.error("Tenant name and subject are required");
      return;
    }

    const newTicket: TicketItem = {
      id: `tkt-${Date.now()}`,
      ticketCode: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      tenantName,
      subject,
      category,
      priority,
      status: "OPEN",
      created_at: new Date().toISOString(),
    };

    setTickets([newTicket, ...tickets]);
    toast.success("Support ticket logged successfully");
    setIsCreateOpen(false);
    setTenantName("");
    setSubject("");
  };

  const handleStatusChange = (id: string, nextStatus: TicketItem["status"]) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: nextStatus } : t))
    );
    toast.success(`Ticket status updated to ${nextStatus}`);
  };

  return (
    <div className="p-5 space-y-5 bg-slate-50/50 min-h-screen text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="text-red-600 w-5 h-5" /> Platform Support & Feedback Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Resolve tenant escalation tickets, monitor response turnaround, and capture feedback
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-xs cursor-pointer"
        >
          <Plus size={14} /> Log Support Ticket
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Total Support Tickets</span>
            <div className="text-xl font-bold text-slate-900 mt-0.5">{tickets.length}</div>
          </div>
          <div className="p-2.5 bg-red-50 text-red-600 rounded-lg">
            <MessageSquare size={18} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Open Escalations</span>
            <div className="text-xl font-bold text-amber-600 mt-0.5">{openTicketsCount}</div>
          </div>
          <div className="p-2.5 bg-amber-50 text-amber-600 rounded-lg">
            <Clock size={18} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Resolved Cases</span>
            <div className="text-xl font-bold text-emerald-600 mt-0.5">{resolvedTicketsCount}</div>
          </div>
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckCircle2 size={18} />
          </div>
        </div>
      </div>

      {/* Tickets Table / Empty State */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Tenant Support Tickets</h2>
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
            <input
              type="text"
              placeholder="Search tickets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-red-500"
            />
          </div>
        </div>

        {tickets.length === 0 ? (
          <EmptyState
            icon={HelpCircle}
            title="No Support Tickets Active"
            description="There are currently no outstanding escalation tickets from tenant organizations."
            actionLabel="Create Ticket"
            onAction={() => setIsCreateOpen(true)}
          />
        ) : (
          <div className="overflow-x-auto border border-slate-100 rounded-lg">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[11px] font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3.5">Ticket ID</th>
                  <th className="py-2.5 px-3.5">Organization</th>
                  <th className="py-2.5 px-3.5">Subject</th>
                  <th className="py-2.5 px-3.5">Category</th>
                  <th className="py-2.5 px-3.5">Priority</th>
                  <th className="py-2.5 px-3.5">Status</th>
                  <th className="py-2.5 px-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tickets.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-2.5 px-3.5 font-mono text-[11px] font-semibold text-slate-800">
                      {t.ticketCode}
                    </td>
                    <td className="py-2.5 px-3.5 font-medium text-slate-900">{t.tenantName}</td>
                    <td className="py-2.5 px-3.5">{t.subject}</td>
                    <td className="py-2.5 px-3.5 text-slate-500">{t.category}</td>
                    <td className="py-2.5 px-3.5">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-semibold rounded ${
                          t.priority === "HIGH" || t.priority === "URGENT"
                            ? "bg-red-50 text-red-700 border border-red-200"
                            : "bg-slate-100 text-slate-700 border border-slate-200"
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${
                          t.status === "RESOLVED"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 text-right">
                      {t.status !== "RESOLVED" && (
                        <button
                          onClick={() => handleStatusChange(t.id, "RESOLVED")}
                          className="px-2 py-1 text-[11px] font-medium bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded border border-emerald-200 cursor-pointer"
                        >
                          Resolve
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

      {/* Modal: Log Ticket */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/60">
              <h3 className="text-sm font-bold text-slate-900">Log Support Ticket</h3>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="p-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Organization Name</label>
                <input
                  type="text"
                  required
                  value={tenantName}
                  onChange={(e) => setTenantName(e.target.value)}
                  placeholder="e.g. Acme Corp"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Subject / Issue Summary</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Database connection latency"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none bg-white"
                  >
                    <option value="General Support">General Support</option>
                    <option value="Billing & Plans">Billing & Plans</option>
                    <option value="Database / Isolation">Database / Isolation</option>
                    <option value="Access / RBAC">Access / RBAC</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none bg-white"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>
                  </select>
                </div>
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
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
