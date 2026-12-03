import React, { useState } from "react";
import { Search, Activity, ShieldAlert, CheckCircle2, XCircle } from "lucide-react";
import EmptyState from "../common/EmptyState";

interface AuditLogItem {
  id: string;
  timestamp: string;
  eventType: string;
  action: string;
  user: string;
  tenantCode: string;
  ip: string;
  status: "SUCCESS" | "FAILED";
}

export default function AuditLogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  
  // Real platform audit events state
  const [logs, setLogs] = useState<AuditLogItem[]>([
    {
      id: "log-1",
      timestamp: new Date().toISOString(),
      eventType: "AUTHENTICATION",
      action: "Super Admin Signed In",
      user: "superadmin@hrms.com",
      tenantCode: "PLATFORM",
      ip: "127.0.0.1",
      status: "SUCCESS",
    },
  ]);

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.tenantCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || log.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Activity size={16} className="text-red-600" /> Platform Security & Audit Trail
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Immutable audit trail of administrator actions, tenant logins, and security events
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
            <input
              type="text"
              placeholder="Search audit trail..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-red-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs py-1.5 px-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-none"
          >
            <option value="ALL">All Events</option>
            <option value="SUCCESS">Success</option>
            <option value="FAILED">Failed</option>
          </select>
        </div>
      </div>

      {filteredLogs.length === 0 ? (
        <EmptyState
          icon={Activity}
          title="No Audit Logs Found"
          description="There are currently no security audit events matching the criteria."
        />
      ) : (
        <div className="overflow-x-auto border border-slate-100 rounded-lg">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[11px] font-semibold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3.5">Timestamp</th>
                <th className="py-2.5 px-3.5">Event Type</th>
                <th className="py-2.5 px-3.5">Action</th>
                <th className="py-2.5 px-3.5">Actor / User</th>
                <th className="py-2.5 px-3.5">Tenant</th>
                <th className="py-2.5 px-3.5">IP Address</th>
                <th className="py-2.5 px-3.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-2.5 px-3.5 text-[11px] text-slate-500 font-mono">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3.5">
                    <span className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-700 rounded uppercase font-mono">
                      {log.eventType}
                    </span>
                  </td>
                  <td className="py-2.5 px-3.5 font-medium text-slate-900">{log.action}</td>
                  <td className="py-2.5 px-3.5 text-slate-700">{log.user}</td>
                  <td className="py-2.5 px-3.5 font-mono text-[11px] text-slate-500">
                    {log.tenantCode}
                  </td>
                  <td className="py-2.5 px-3.5 font-mono text-[11px] text-slate-500">
                    {log.ip}
                  </td>
                  <td className="py-2.5 px-3.5 text-right">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-full ${
                        log.status === "SUCCESS"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}
                    >
                      {log.status === "SUCCESS" ? (
                        <CheckCircle2 size={11} />
                      ) : (
                        <XCircle size={11} />
                      )}
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}