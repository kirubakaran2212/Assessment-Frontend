"use client"

import { X, Plus } from "lucide-react"
import { useState } from "react"
import { COLORS, FONTS } from "../../../constant/index" 

interface CreatePermissionGroupModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CreatePermissionGroupModal({
  isOpen,
  onClose,
}: CreatePermissionGroupModalProps) {
  const [selectedColor, setSelectedColor] = useState<string>("blue")

  const colors = [
    { id: "blue", class: "bg-blue-500" },
    { id: "green", class: "bg-green-500" },
    { id: "purple", class: "bg-purple-500" },
    { id: "orange", class: "bg-orange-500" },
    { id: "pink", class: "bg-pink-500" },
    { id: "cyan", class: "bg-cyan-500" },
  ]

  const modules = [
    "Recruitment",
    "Payroll",
    "Attendance",
    "Leave",
    "Performance",
    "Assets",
    "Documents",
    "Training",
  ]

  const permissions = ["Create", "Read", "Update", "Delete", "Export"]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-opacity-40 flex items-center justify-center z-50 p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-lg max-w-2xl w-full overflow-hidden animate-fadeIn h-full max-h-[90vh] flex flex-col">

        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 style={FONTS.headers} className="text-gray-900">
              Create Permission Group
            </h2>
            <p style={FONTS.headers_description} className="text-gray-500 mt-1">
              Create a new tenant Organization with configuration.
            </p>
          </div>

          <button
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <X className="h-4 w-4 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label style={FONTS.Table_Body} className="text-gray-700">
                Group Name
              </label>
              <input
                type="text"
                placeholder="Finance Operations"
                style={FONTS.Table_Body}
                className="w-full bg-gray-50 border border-gray-200 rounded-md p-2 focus:bg-white focus:border-gray-400 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label style={FONTS.Table_Body} className="text-gray-700">
                Category
              </label>
              <select 
                style={FONTS.Table_Body}
                className="w-full bg-gray-50 border border-gray-200 rounded-md p-2 focus:bg-white focus:border-gray-400 outline-none cursor-pointer"
              >
                <option value="core">Core</option>
                <option value="hr">HR</option>
                <option value="finance">Finance</option>
                <option value="operations">Operations</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label style={FONTS.Table_Body} className="text-gray-700">
              Description
            </label>
            <textarea
              placeholder="Brief description of this permission group"
              style={FONTS.Table_Body}
              className="w-full bg-gray-50 border border-gray-200 rounded-md p-2 min-h-20 resize-none focus:bg-white focus:border-gray-400 outline-none"
            />
          </div>

          <div className="space-y-3">
            <label style={FONTS.Table_Body} className="text-gray-700">
              Color Theme
            </label>

            <div className="flex gap-3">
              {colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  className={`w-22 h-8 rounded-md transition-all cursor-pointer ${color.class} ${
                    selectedColor === color.id
                      ? "ring-2 ring-offset-2 ring-gray-400 scale-105"
                      : "hover:opacity-90"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label style={FONTS.Table_Body} className="text-gray-700">
              Select Modules
            </label>

            <div className="grid grid-cols-2 gap-3">
              {modules.map((module) => (
                <label
                  key={module}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    className="h-4 w-4 border-gray-300"
                  />
                  <span style={FONTS.Table_Body} className="text-gray-700">
                    {module}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label style={FONTS.Table_Body} className="text-gray-700">
              Select Permissions
            </label>

            <div className="flex flex-wrap gap-4">
              {permissions.map((permission) => (
                <label
                  key={permission}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer min-w-[120px]"
                >
                  <input
                    type="checkbox"
                    className="h-4 w-4 border-gray-300"
                  />
                  <span style={FONTS.Table_Body} className="text-gray-700">
                    {permission}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
          <button
            onClick={onClose}
            style={FONTS.button_Text}
            className="px-6 py-2 border border-gray-200 rounded-md text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            Cancel
          </button>

          <button 
            className="px-6 py-2 text-white rounded-md hover:bg-gray-800 flex items-center gap-2 cursor-pointer"
            style={{ ...FONTS.button_Text, backgroundColor: COLORS.button_black }}
          >
            <Plus className="h-4 w-4" />
            Create Group
          </button>
        </div>
      </div>
    </div>
  )
}