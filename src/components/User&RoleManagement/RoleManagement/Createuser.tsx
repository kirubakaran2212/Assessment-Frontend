"use client";

import { X, Plus, Check, ShieldAlert } from "lucide-react";
import { useState } from "react";

import { COLORS, FONTS } from "../../../constant/index"; 

interface CreateRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateRoleModal({ isOpen, onClose }: CreateRoleModalProps) {
  const [roleName, setRoleName] = useState("Regional Manager");
  const [description, setDescription] = useState("Brief description of this role");
  const [scope, setScope] = useState("Tenant");
  const [dataAccess, setDataAccess] = useState("Department Only");

  interface Permission {
    module: string;
    create: boolean;
    read: boolean;
    update: boolean;
    delete: boolean;
    export: boolean;
  }

  type PermissionKey = Exclude<keyof Permission, "module">;

  const [permissions, setPermissions] = useState<Permission[]>([
    { module: "Recruitment", create: true, read: true, update: true, delete: false, export: true },
    { module: "Payroll", create: false, read: true, update: false, delete: false, export: false },
    { module: "Attendance", create: true, read: true, update: true, delete: true, export: true },
    { module: "Leave", create: true, read: true, update: true, delete: false, export: true },
    { module: "Performance", create: true, read: true, update: true, delete: false, export: true },
  ]);

  const [activeRole, setActiveRole] = useState(true);
  const [canApprove, setCanApprove] = useState(false);
  const [auditLog, setAuditLog] = useState(false);

  const togglePermission = (index: number, field: PermissionKey) => {
    const updated = [...permissions];
    updated[index] = { ...updated[index], [field]: !updated[index][field] };
    setPermissions(updated);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col">

        <div
          className="flex justify-between items-start p-6 border-b"
          style={{ borderColor: COLORS.sidebar_red }}
        >
          <div>
            <h2
              style={{
                fontFamily: FONTS.headers.fontFamily,
                fontWeight: FONTS.headers.fontWeight,
                fontSize: FONTS.headers.fontSize,
                color: COLORS.primary_black,
              }}
            >
              Create New Role
            </h2>

            <p
              className="mt-1"
              style={{
                fontFamily: FONTS.headers_description.fontFamily,
                fontSize: FONTS.headers_description.fontSize,
                color: "#6B7280",
              }}
            >
              Define a new role with custom permissions and access controls
            </p>
          </div>

          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">

          <div>
            <label
              className="mb-1.5 block"
              style={{
                fontFamily: FONTS.Table_Body.fontFamily,
                fontSize: "12px",
                color: "#6B7280",
              }}
            >
              Role Name
            </label>

            <input
              type="text"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              className="w-full bg-gray-50 border rounded-md px-3 py-2 text-sm"
              style={{
                fontFamily: FONTS.Table_Body.fontFamily,
              }}
            />
          </div>

          <div>
            <label
              className="mb-1.5 block"
              style={{
                fontFamily: FONTS.Table_Body.fontFamily,
                fontSize: "12px",
                color: "#6B7280",
              }}
            >
              Description
            </label>

            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-50 border rounded-md px-3 py-2 text-sm"
              style={{ fontFamily: FONTS.Table_Body.fontFamily }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                className="mb-1.5 block"
                style={{
                  fontFamily: FONTS.Table_Body.fontFamily,
                  fontSize: "12px",
                  color: "#6B7280",
                }}
              >
                Scope
              </label>

              <select
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="w-full bg-gray-50 border rounded-md px-3 py-2 text-sm"
                style={{
                  fontFamily: FONTS.Table_Body.fontFamily,
                }}
              >
                <option value="Tenant">Tenant</option>
                <option value="Global">Global</option>
              </select>
            </div>

            <div>
              <label
                className="mb-1.5 block"
                style={{
                  fontFamily: FONTS.Table_Body.fontFamily,
                  fontSize: "12px",
                  color: "#6B7280",
                }}
              >
                Data Access
              </label>

              <select
                value={dataAccess}
                onChange={(e) => setDataAccess(e.target.value)}
                className="w-full bg-gray-50 border rounded-md px-3 py-2 text-sm"
                style={{ fontFamily: FONTS.Table_Body.fontFamily }}
              >
                <option value="Department Only">Department Only</option>
                <option value="All Data">All Data</option>
                <option value="Assigned Only">Assigned Only</option>
              </select>
            </div>
          </div>

          <div
            className="border p-4 shadow rounded-2xl"
            style={{ borderColor: COLORS.sidebar_red }}
          >
            <h3
              className="mb-4"
              style={{
                fontFamily: FONTS.card_headers.fontFamily,
                fontSize: FONTS.card_headers.fontSize,
                fontWeight: FONTS.card_headers.fontWeight,
                color: COLORS.primary_black,
              }}
            >
              Permission Matrix
            </h3>

            <div className="bg-gray-50 rounded-lg overflow-hidden">

              <div
                className="grid grid-cols-6 p-4 bg-gray-100 uppercase"
                style={{
                  fontFamily: FONTS.Table_Header.fontFamily,
                  fontSize: "12px",
                  fontWeight: FONTS.Table_Header.fontWeight,
                  color: COLORS.primary_black,
                }}
              >
                <div>Module</div>
                <div className="text-center">Create</div>
                <div className="text-center">Read</div>
                <div className="text-center">Update</div>
                <div className="text-center">Delete</div>
                <div className="text-center">Export</div>
              </div>

              {permissions.map((perm, index) => (
                <div key={index} className="grid grid-cols-6 items-center p-4">
                  <div
                    className="text-sm"
                    style={{
                      fontFamily: FONTS.Table_Body.fontFamily,
                      color: COLORS.primary_black,
                    }}
                  >
                    {perm.module}
                  </div>

                  {["create", "read", "update", "delete", "export"].map((action) => (
                    <div key={action} className="flex justify-center">
                      <button
                        onClick={() => togglePermission(index, action as PermissionKey)}
                        className={`w-5 h-5 rounded flex items-center justify-center transition ${
                          perm[action as keyof typeof perm]
                            ? "text-white"
                            : "bg-gray-200 text-transparent hover:bg-gray-300"
                        }`}
                        style={{
                          backgroundColor: perm[action as keyof typeof perm]
                            ? COLORS.button_black
                            : undefined,
                        }}
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </button>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <button
              className="mt-4 flex items-center gap-2 border px-3 py-2 rounded-md"
              style={{
                borderColor: COLORS.sidebar_red,
                fontFamily: FONTS.button_Text.fontFamily,
              }}
            >
              <Plus className="w-4 h-4" /> Add More Modules
            </button>
          </div>

          <div
            className="border p-4 shadow rounded-2xl"
            style={{ borderColor: COLORS.sidebar_red }}
          >
            <h3
              className="mb-4"
              style={{
                fontFamily: FONTS.card_headers.fontFamily,
                fontSize: FONTS.card_headers.fontSize,
                fontWeight: FONTS.card_headers.fontWeight,
                color: COLORS.primary_black,
              }}
            >
              Additional Settings
            </h3>

            <div className="space-y-3 bg-gray-50 p-4 rounded-lg">

              {[
                {
                  label: "Active Role",
                  desc: "Make this role immediately available",
                  state: activeRole,
                  setState: setActiveRole,
                },
                {
                  label: "Can Approve Requests",
                  desc: "Users with this role can approve leave and other requests",
                  state: canApprove,
                  setState: setCanApprove,
                },
                {
                  label: "Audit Log Access",
                  desc: "Can view system audit logs",
                  state: auditLog,
                  setState: setAuditLog,
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-md shadow-sm">
                  <div>
                    <div
                      className="text-sm"
                      style={{
                        fontFamily: FONTS.Table_Body.fontFamily,
                        color: COLORS.primary_black,
                      }}
                    >
                      {item.label}
                    </div>

                    <div
                      className="text-xs"
                      style={{
                        fontFamily: FONTS.Table_Body.fontFamily,
                        color: "#6B7280",
                      }}
                    >
                      {item.desc}
                    </div>
                  </div>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.state}
                      onChange={(e) => item.setState(e.target.checked)}
                      className="sr-only peer"
                    />

                    <div
                      className="w-10 h-5 bg-gray-300 rounded-full peer peer-checked:bg-gray-900 transition-all"
                    ></div>

                    <div className="absolute left-1 top-1 w-3.5 h-3.5 bg-white rounded-full transition-all peer-checked:translate-x-5"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="p-6 border-t bg-white flex justify-end gap-3"
          style={{ borderColor: COLORS.sidebar_red }}
        >
          <button
            onClick={onClose}
            className="px-6 py-2.5 border rounded-md"
            style={{
              borderColor: COLORS.sidebar_red,
              fontFamily: FONTS.button_Text.fontFamily,
            }}
          >
            Cancel
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-md flex items-center text-white"
            style={{
              backgroundColor: COLORS.button_black,
              fontFamily: FONTS.button_Text.fontFamily,
            }}
          >
            <ShieldAlert className="w-4 h-4 mr-2" />
            Create Role
          </button>
        </div>
      </div>
    </div>
  );
}
