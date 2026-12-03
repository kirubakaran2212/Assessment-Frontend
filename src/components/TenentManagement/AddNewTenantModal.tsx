import React, { useState } from "react";
import { X, ChevronDown, Database, Server, Check } from "lucide-react";
import { COLORS, FONTS } from "../../constant";
import { useAppDispatch } from "../../app/hooks";
import { createTenant } from "../../features/tenant/tenantThunks";
import { toast } from "react-toastify";

interface AddNewTenantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddNewTenantModal: React.FC<AddNewTenantModalProps> = ({
  isOpen,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    companyName: "",
    tenantName: "",
    tenantCode: "",
    domain: "",
    industry: "Technology",
    country: "United States",
    companyEmail: "",
    companyPhone: "",
    timeZone: "UTC",
    currency: "USD",
    adminName: "",
    password: "",
    confirmPassword: "",
    plan: "Professional",
    billingCycle: "monthly",
    licenses: 50,
    dbStrategy: "SHARED" as "SHARED" | "DEDICATED",
  });

  const [selectedModules, setSelectedModules] = useState<string[]>([
    "Core HR",
    "Attendance",
    "Leave Management",
    "Payroll",
    "Asset Management",
    "HelpDesk",
  ]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "licenses" ? Number(value) : value,
    }));
  };

  const nextStep = () => {
    if (step === 1) {
      if (!formData.companyName || !formData.tenantCode || !formData.domain) {
        toast.error("Please fill in Company Name, Tenant Code, and Domain");
        return;
      }
    }
    if (step === 2) {
      if (!formData.companyEmail || !formData.companyPhone) {
        toast.error("Please fill in Email and Phone");
        return;
      }
    }
    if (step === 3) {
      if (!formData.password || formData.password.length < 6) {
        toast.error("Password must be at least 6 characters");
        return;
      }
    }
    if (step < 5) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const toggleModule = (module: string) => {
    setSelectedModules((prev) =>
      prev.includes(module)
        ? prev.filter((item) => item !== module)
        : [...prev, module]
    );
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        tenantName: formData.tenantName || formData.companyName,
        tenantCode: formData.tenantCode.toUpperCase().replace(/\s+/g, "_"),
        domain: formData.domain.toLowerCase().replace(/\s+/g, ""),
        companyName: formData.companyName,
        companyEmail: formData.companyEmail,
        companyPhone: formData.companyPhone,
        password: formData.password,
        industry: formData.industry,
        country: formData.country,
        currency: formData.currency,
        timeZone: formData.timeZone,
        plan: formData.plan,
        billingCycle: formData.billingCycle,
        licenses: formData.licenses,
        dbStrategy: formData.dbStrategy,
        enabledModules: selectedModules,
        role: "Tenant Admin",
      };

      const resultAction = await dispatch(createTenant(payload));
      if (createTenant.fulfilled.match(resultAction)) {
        toast.success(
          `Tenant "${formData.companyName}" successfully provisioned with ${
            formData.dbStrategy === "DEDICATED" ? "Dedicated Database" : "Shared Database"
          }!`
        );
        onClose();
      } else {
        toast.error((resultAction.payload as string) || "Failed to create tenant");
      }
    } catch (err: any) {
      toast.error(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const modules = [
    "Core HR",
    "Recruitment",
    "Onboarding",
    "Attendance",
    "Leave Management",
    "Timesheet",
    "Payroll",
    "Performance",
    "Learning & Development",
    "Asset Management",
    "Document Management",
    "HelpDesk",
  ];

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-6 md:p-8 overflow-y-auto max-h-[92vh]">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-bold text-gray-900" style={{ ...FONTS.card_headers }}>
              Add New Tenant
            </h2>
            <p className="text-gray-500 text-xs mt-0.5">
              Provision a new enterprise tenant organization with database strategy
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-6 px-2">
          {[
            { num: 1, label: "Company" },
            { num: 2, label: "Contact" },
            { num: 3, label: "Admin" },
            { num: 4, label: "Subscription & DB" },
            { num: 5, label: "Modules" },
          ].map((item, idx) => (
            <div key={item.num} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    item.num === step
                      ? "bg-black text-white ring-4 ring-black/10"
                      : item.num < step
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {item.num < step ? <Check className="w-4 h-4" /> : item.num}
                </div>
                <span className="text-[10px] text-gray-500 font-medium mt-1 text-center">
                  {item.label}
                </span>
              </div>
              {idx < 4 && (
                <div
                  className={`flex-1 h-[2px] mx-2 mb-3 transition-colors ${
                    item.num < step ? "bg-green-500" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Company Information */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-gray-900 border-b border-gray-100 pb-2">
              1. Company Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Company Legal Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Acme Global Inc."
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:border-black outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Tenant Code (Identifier) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="tenantCode"
                  value={formData.tenantCode}
                  onChange={handleChange}
                  placeholder="e.g. ACME"
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs uppercase font-mono text-gray-900 focus:border-black outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Domain / Subdomain <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:border-black">
                  <input
                    type="text"
                    name="domain"
                    value={formData.domain}
                    onChange={handleChange}
                    placeholder="acme"
                    className="w-full px-3.5 py-2.5 text-xs text-gray-900 outline-none"
                    required
                  />
                  <span className="bg-gray-50 text-gray-400 text-xs px-3 py-2.5 border-l border-gray-200">
                    .hrms.com
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Industry</label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:border-black outline-none"
                >
                  <option value="Technology">Technology & Software</option>
                  <option value="Finance">Finance & Banking</option>
                  <option value="Healthcare">Healthcare & Pharma</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Retail">Retail & E-commerce</option>
                  <option value="Services">Professional Services</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Country</label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:border-black outline-none"
                >
                  <option value="United States">United States</option>
                  <option value="India">India</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="Singapore">Singapore</option>
                  <option value="UAE">United Arab Emirates</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Contact & Regional Details */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-gray-900 border-b border-gray-100 pb-2">
              2. Contact & Regional Settings
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Official Company Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="companyEmail"
                  value={formData.companyEmail}
                  onChange={handleChange}
                  placeholder="admin@acme.com"
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:border-black outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Company Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="companyPhone"
                  value={formData.companyPhone}
                  onChange={handleChange}
                  placeholder="+1 (555) 019-2834"
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:border-black outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Currency</label>
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:border-black outline-none"
                >
                  <option value="USD">USD ($)</option>
                  <option value="INR">INR (₹)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="AED">AED (د.إ)</option>
                  <option value="CAD">CAD ($)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Timezone</label>
                <select
                  name="timeZone"
                  value={formData.timeZone}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:border-black outline-none"
                >
                  <option value="UTC">UTC (Coordinated Universal Time)</option>
                  <option value="Asia/Kolkata">Asia/Kolkata (IST +5:30)</option>
                  <option value="America/New_York">America/New_York (EST -5:00)</option>
                  <option value="America/Los_Angeles">America/Los_Angeles (PST -8:00)</option>
                  <option value="Europe/London">Europe/London (GMT +0:00)</option>
                  <option value="Asia/Dubai">Asia/Dubai (GST +4:00)</option>
                  <option value="Asia/Singapore">Asia/Singapore (SGT +8:00)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Admin Setup */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-gray-900 border-b border-gray-100 pb-2">
              3. Initial Tenant Administrator Setup
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Tenant Admin Email
                </label>
                <input
                  type="email"
                  value={formData.companyEmail}
                  disabled
                  className="w-full border border-gray-200 bg-gray-50 rounded-xl px-3.5 py-2.5 text-xs text-gray-500 outline-none"
                />
                <p className="text-[10px] text-gray-400 mt-1">
                  Uses the company email as the primary tenant administrator account
                </p>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Initial Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min 6 characters"
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:border-black outline-none"
                  required
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Subscription & Database Strategy */}
        {step === 4 && (
          <div className="space-y-5">
            <h3 className="font-bold text-sm text-gray-900 border-b border-gray-100 pb-2">
              4. Multi-Tenant Database Strategy & Subscription
            </h3>

            {/* Database Strategy Selection */}
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-2">
                Select Database Strategy <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {/* Option 1: Shared Database */}
                <div
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, dbStrategy: "SHARED" }))
                  }
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    formData.dbStrategy === "SHARED"
                      ? "border-black bg-gray-50/70 ring-2 ring-black/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <Database
                      className={`w-4 h-4 ${
                        formData.dbStrategy === "SHARED" ? "text-black" : "text-gray-400"
                      }`}
                    />
                    <h4 className="text-xs font-bold text-gray-900">
                      Shared Database (Standard)
                    </h4>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    Uses the platform shared PostgreSQL database with secure row-level
                    isolation via <code className="text-[10px] bg-gray-200 px-1 rounded">tenant_id</code>.
                  </p>
                  <div className="mt-2 text-[10px] font-semibold text-emerald-600">
                    ✓ Cost-efficient • Instant Provisioning
                  </div>
                </div>

                {/* Option 2: Separate Dedicated Database */}
                <div
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, dbStrategy: "DEDICATED" }))
                  }
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    formData.dbStrategy === "DEDICATED"
                      ? "border-black bg-gray-50/70 ring-2 ring-black/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <Server
                      className={`w-4 h-4 ${
                        formData.dbStrategy === "DEDICATED" ? "text-black" : "text-gray-400"
                      }`}
                    />
                    <h4 className="text-xs font-bold text-gray-900">
                      Separate Dedicated Database
                    </h4>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    Provisions an isolated PostgreSQL database with dedicated schema, connection
                    pool, and independent data storage.
                  </p>
                  <div className="mt-2 text-[10px] font-semibold text-purple-600">
                    ✓ Maximum Data Isolation • Enterprise Grade
                  </div>
                </div>
              </div>
            </div>

            {/* Plan & Licenses */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Plan</label>
                <select
                  name="plan"
                  value={formData.plan}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:border-black outline-none"
                >
                  <option value="Professional">Professional ($49/seat)</option>
                  <option value="Business">Business ($79/seat)</option>
                  <option value="Enterprise">Enterprise ($129/seat)</option>
                  <option value="Trial">14-Day Free Trial</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Billing Cycle
                </label>
                <select
                  name="billingCycle"
                  value={formData.billingCycle}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:border-black outline-none"
                >
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly (20% Discount)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Employee Licenses
                </label>
                <input
                  type="number"
                  name="licenses"
                  min="5"
                  max="10000"
                  value={formData.licenses}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:border-black outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 5: System Configuration / Enabled Modules */}
        {step === 5 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-gray-900 border-b border-gray-100 pb-2">
              5. Module & Feature Permissions
            </h3>
            <p className="text-xs text-gray-500">
              Select which functional HRMS modules are enabled for this tenant organization:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {modules.map((module) => {
                const isSelected = selectedModules.includes(module);
                return (
                  <button
                    key={module}
                    type="button"
                    onClick={() => toggleModule(module)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-semibold text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-black text-white border-black shadow-xs"
                        : "bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200"
                    }`}
                  >
                    <span>{module}</span>
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>

            {/* Summary Banner */}
            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 text-xs text-gray-600 mt-4 space-y-1">
              <div className="font-bold text-gray-900">Provisioning Summary:</div>
              <div>
                Organization: <strong>{formData.companyName}</strong> ({formData.tenantCode})
              </div>
              <div>
                Database Strategy:{" "}
                <span className="font-bold text-emerald-600">
                  {formData.dbStrategy === "DEDICATED"
                    ? "Dedicated Tenant Database"
                    : "Shared Database Isolation"}
                </span>
              </div>
              <div>
                Plan: <strong>{formData.plan}</strong> • Licenses: <strong>{formData.licenses}</strong>
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
          <span className="text-xs text-gray-400 font-medium">Step {step} of 5</span>

          <div className="flex gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={prevStep}
                disabled={loading}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl text-xs font-semibold cursor-pointer transition"
              >
                Previous
              </button>
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-6 py-2 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-bold cursor-pointer transition shadow-xs"
              >
                Next Step
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-bold cursor-pointer transition shadow-xs disabled:opacity-50 flex items-center gap-1.5"
              >
                {loading ? "Provisioning..." : "Provision Tenant"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewTenantModal;
