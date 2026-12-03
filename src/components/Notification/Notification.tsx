import React, { useState } from "react";
import {
  Bell,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  Edit2,
  Trash2,
  Mail,
  MessageSquare,
  Sparkles,
  Code,
  X,
} from "lucide-react";
import EmptyState from "../common/EmptyState";
import { toast } from "react-toastify";

export interface NotificationTemplateItem {
  id: string;
  name: string;
  category: string;
  channel: "EMAIL" | "SMS" | "IN_APP";
  subject?: string;
  content: string;
  variables: string[];
  is_active: boolean;
  created_at: string;
}

export default function Notification() {
  const [activeTab, setActiveTab] = useState<"EMAIL" | "SMS" | "IN_APP">("EMAIL");
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<NotificationTemplateItem | null>(null);

  // Template State (Stored in localStorage / state for real operational templates)
  const [templates, setTemplates] = useState<NotificationTemplateItem[]>([
    {
      id: "tpl-1",
      name: "Welcome & Credentials Dispatch",
      category: "Onboarding",
      channel: "EMAIL",
      subject: "Welcome to {{company_name}} - Your HRMS Portal Credentials",
      content:
        "Hello {{employee_name}},\n\nYour account has been created for {{company_name}} HRMS portal.\nLogin URL: {{login_url}}\nTemporary Password: {{temporary_password}}\n\nPlease change your password on initial sign in.",
      variables: ["{{employee_name}}", "{{company_name}}", "{{login_url}}", "{{temporary_password}}"],
      is_active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "tpl-2",
      name: "Security OTP Verification",
      category: "Authentication",
      channel: "EMAIL",
      subject: "Your HRMS Platform Verification OTP: {{otp_code}}",
      content:
        "Hello {{employee_name}},\n\nYour verification OTP is {{otp_code}}. This code is valid for 10 minutes. Do not share this code with anyone.",
      variables: ["{{employee_name}}", "{{otp_code}}"],
      is_active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "tpl-3",
      name: "Payslip Generation Notification",
      category: "Payroll",
      channel: "EMAIL",
      subject: "Your Payslip for {{month}} {{year}} is Ready",
      content:
        "Hello {{employee_name}},\n\nYour payslip for {{month}} {{year}} is now available for download.\nView payslip: {{payslip_url}}",
      variables: ["{{employee_name}}", "{{month}}", "{{year}}", "{{payslip_url}}"],
      is_active: true,
      created_at: new Date().toISOString(),
    },
  ]);

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("General");
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [variablesInput, setVariablesInput] = useState("");

  const filteredTemplates = templates.filter(
    (t) =>
      t.channel === activeTab &&
      (t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase()))
  );

  const handleOpenCreate = () => {
    setEditingTemplate(null);
    setName("");
    setCategory("General");
    setSubject("");
    setContent("");
    setVariablesInput("");
    setIsCreateOpen(true);
  };

  const handleOpenEdit = (t: NotificationTemplateItem) => {
    setEditingTemplate(t);
    setName(t.name);
    setCategory(t.category);
    setSubject(t.subject || "");
    setContent(t.content);
    setVariablesInput(t.variables.join(", "));
    setIsCreateOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) {
      toast.error("Template name and content are required");
      return;
    }

    const varList = variablesInput
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);

    if (editingTemplate) {
      setTemplates((prev) =>
        prev.map((t) =>
          t.id === editingTemplate.id
            ? { ...t, name, category, subject, content, variables: varList }
            : t
        )
      );
      toast.success("Template updated successfully");
    } else {
      const newTpl: NotificationTemplateItem = {
        id: `tpl-${Date.now()}`,
        name,
        category,
        channel: activeTab,
        subject,
        content,
        variables: varList,
        is_active: true,
        created_at: new Date().toISOString(),
      };
      setTemplates((prev) => [newTpl, ...prev]);
      toast.success("Template created successfully");
    }

    setIsCreateOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this template?")) {
      setTemplates((prev) => prev.filter((t) => t.id !== id));
      toast.success("Template deleted successfully");
    }
  };

  const handleToggle = (id: string) => {
    setTemplates((prev) =>
      prev.map((t) => (t.id === id ? { ...t, is_active: !t.is_active } : t))
    );
  };

  return (
    <div className="p-5 space-y-5 bg-slate-50/50 min-h-screen text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Bell className="text-red-600 w-5 h-5" /> Notification & Document Templates
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure system-wide message templates and dynamic token injections for automated communications
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-xs cursor-pointer"
        >
          <Plus size={14} /> New Template
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab("EMAIL")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
            activeTab === "EMAIL"
              ? "bg-red-50 text-red-700 border border-red-200 font-semibold"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Mail size={14} /> Email Templates
        </button>
        <button
          onClick={() => setActiveTab("SMS")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
            activeTab === "SMS"
              ? "bg-red-50 text-red-700 border border-red-200 font-semibold"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <MessageSquare size={14} /> SMS Templates
        </button>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
          <input
            type="text"
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:border-red-500 focus:bg-white outline-none"
          />
        </div>
      </div>

      {/* Templates Grid / Empty State */}
      {filteredTemplates.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={`No ${activeTab} Templates Configured`}
          description="Create your first message template to enable automated platform notifications."
          actionLabel="Create Template"
          onAction={handleOpenCreate}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTemplates.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-4 flex flex-col justify-between hover:border-slate-300 transition space-y-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100">
                    {t.category}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleToggle(t.id)}
                      className={`p-1 rounded ${
                        t.is_active ? "text-emerald-600" : "text-slate-400"
                      }`}
                      title={t.is_active ? "Active" : "Inactive"}
                    >
                      {t.is_active ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    </button>
                    <button
                      onClick={() => handleOpenEdit(t)}
                      className="p-1 text-slate-400 hover:text-slate-700 rounded"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="p-1 text-slate-400 hover:text-red-600 rounded"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-900 mt-2">{t.name}</h3>
                {t.subject && (
                  <p className="text-xs font-medium text-slate-600 mt-1 truncate">
                    Subject: {t.subject}
                  </p>
                )}

                <div className="mt-2.5 p-2.5 bg-slate-50 rounded-lg border border-slate-100 text-[11px] text-slate-600 font-mono line-clamp-3 whitespace-pre-wrap">
                  {t.content}
                </div>

                {/* Variables Tokens */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {t.variables.map((v, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                <span>Channel: {t.channel}</span>
                <span>{new Date(t.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Create/Edit Template */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/60">
              <h3 className="text-sm font-bold text-slate-900">
                {editingTemplate ? "Edit Notification Template" : "Create Notification Template"}
              </h3>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Template Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Employee Welcome Letter"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Onboarding, Security, Payroll"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none"
                />
              </div>

              {activeTab === "EMAIL" && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Welcome to {{company_name}}"
                    className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Message Content</label>
                <textarea
                  rows={4}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type message content with dynamic variable placeholders..."
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none resize-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Dynamic Variables (Comma-separated)
                </label>
                <input
                  type="text"
                  value={variablesInput}
                  onChange={(e) => setVariablesInput(e.target.value)}
                  placeholder="{{employee_name}}, {{company_name}}, {{otp_code}}"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none font-mono"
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
                  Save Template
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
