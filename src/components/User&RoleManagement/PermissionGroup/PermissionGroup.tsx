"use client";

import { useState } from "react";
import { useSelector } from "react-redux";

import { Eye, Check, Plus } from "lucide-react";

import {
  Briefcase,
  Calculator,
  Settings,
  GraduationCap,
  Key,
  BarChart3,
} from "lucide-react";

import { CreatePermissionGroupModal } from "./CreatePermission";


import { selectPermissionGroups } from "../../User&RoleManagement/Redux/permissionsSlice";
import { selectModulePermissions } from "../../User&RoleManagement/Redux/modulePermissionsSlice";

import { COLORS, FONTS } from "../../../constant/index"; 

const iconMap: any = {
  Briefcase,
  Calculator,
  Settings,
  GraduationCap,
  Key,
  BarChart3,
};

export function PermissionsView() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const permissionGroups = useSelector(selectPermissionGroups);
  const modulePermissions = useSelector(selectModulePermissions);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3 sm:gap-0">
        <h2
          style={FONTS.button_Text}
          className="flex items-center gap-2 text-gray-700 rounded-2xl p-1 px-3 bg-gray-100"
        >
          <Check className="w-4 h-4 text-green-600" />
          Permission Groups
        </h2>

        <button
          onClick={() => setIsModalOpen(true)}
          style={{ ...FONTS.button_Text, backgroundColor: COLORS.button_black }}
          className="flex items-center text-white px-4 py-2 rounded-md hover:bg-gray-800 shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Permission
        </button>
      </div>

      <div className="border p-2 rounded-2xl border-amber-50 shadow">
        <div className="flex items-center justify-between mb-4">
          <h2 style={FONTS.large_card_header} className="text-gray-700">
            Permission Groups
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {permissionGroups.map((group, index) => {
            const IconComponent = iconMap[group.icon];
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-100 p-4 sm:p-6 shadow-sm hover:shadow-md transition cursor-pointer"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className={`p-2 rounded-lg ${group.iconBg}`}>
                    <IconComponent className={`w-5 h-5 ${group.iconColor}`} />
                  </div>

                  <div>
                    <h3 style={FONTS.card_headers} className="text-gray-900 text-sm sm:text-base">
                      {group.title}
                    </h3>

                    <span
                      style={FONTS.card_subDescripription}
                      className="mt-1 inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs sm:text-sm rounded"
                    >
                      {group.tag}
                    </span>
                  </div>
                </div>

                <p style={FONTS.headers_description} className="text-gray-500 mb-4 h-10 text-xs sm:text-sm">
                  {group.description}
                </p>

                <div className="mb-6">
                  <div
                    style={FONTS.card_subDescripription}
                    className="flex justify-between mb-2 text-gray-500 text-xs sm:text-sm"
                  >
                    <span>Modules</span>
                    <span>{group.moduleCount}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.modules.map((module: string, idx: number) => (
                      <span
                        key={idx}
                        style={FONTS.card_subDescripription}
                        className="px-2 py-1 border border-gray-200 text-gray-600 bg-gray-50 text-xs sm:text-sm rounded"
                      >
                        {module}
                      </span>
                    ))}

                    {group.moreModules > 0 && (
                      <span
                        style={FONTS.card_subDescripription}
                        className="px-2 py-1 border border-gray-200 text-gray-600 bg-gray-50 text-xs sm:text-sm rounded"
                      >
                        +{group.moreModules} More
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 py-4 border-t border-gray-100 mb-4 text-center text-xs sm:text-sm">
                  <div>
                    <div style={FONTS.card_Numbers} className="text-blue-600">
                      {group.stats.permissions}
                    </div>
                    <div style={FONTS.card_subDescripription} className="text-gray-400">Permissions</div>
                  </div>

                  <div className="border-l border-gray-100">
                    <div style={FONTS.card_Numbers} className="text-purple-600">
                      {group.stats.roles}
                    </div>
                    <div style={FONTS.card_subDescripription} className="text-gray-400">Roles</div>
                  </div>

                  <div className="border-l border-gray-100">
                    <div style={FONTS.card_Numbers} className="text-green-600">
                      {group.stats.users}
                    </div>
                    <div style={FONTS.card_subDescripription} className="text-gray-400">Users</div>
                  </div>
                </div>

                <button
                  style={FONTS.car_buttons}
                  className="w-full flex items-center justify-center gap-2 py-2 border border-gray-200 text-gray-600 rounded hover:bg-gray-50 transition cursor-pointer text-xs sm:text-sm"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 overflow-x-auto">
        <h2 style={FONTS.large_card_header} className="text-gray-800 mb-6 text-sm sm:text-base">
          Module Permissions
        </h2>

        <table className="w-full min-w-[600px] sm:min-w-full">
          <thead>
            <tr className="border-b border-gray-100 uppercase text-xs sm:text-sm">
              <th style={FONTS.Table_Header} className="text-left py-3 px-2 sm:py-4 sm:px-4 text-gray-500">Module</th>
              <th style={FONTS.Table_Header} className="text-center py-3 px-2 sm:py-4 sm:px-4 text-gray-500">Create</th>
              <th style={FONTS.Table_Header} className="text-center py-3 px-2 sm:py-4 sm:px-4 text-gray-500">Read</th>
              <th style={FONTS.Table_Header} className="text-center py-3 px-2 sm:py-4 sm:px-4 text-gray-500">Update</th>
              <th style={FONTS.Table_Header} className="text-center py-3 px-2 sm:py-4 sm:px-4 text-gray-500">Delete</th>
              <th style={FONTS.Table_Header} className="text-center py-3 px-2 sm:py-4 sm:px-4 text-gray-500">Export</th>
              <th style={FONTS.Table_Header} className="text-right py-3 px-2 sm:py-4 sm:px-4 text-gray-500">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {modulePermissions.map((module: any, index: number) => (
              <tr key={index} className="hover:bg-gray-50 transition">
                <td className="py-2 sm:py-4 px-2 sm:px-4">
                  <div style={FONTS.Table_Body_2} className="text-gray-900 text-xs sm:text-sm">
                    {module.name}
                  </div>
                  <div style={FONTS.card_subDescripription} className="text-gray-500 text-xs sm:text-sm">
                    {module.description}
                  </div>
                </td>

                <td className="py-2 sm:py-4 px-2 sm:px-4 text-center"><PermissionCheck active={module.permissions.create} /></td>
                <td className="py-2 sm:py-4 px-2 sm:px-4 text-center"><PermissionCheck active={module.permissions.read} /></td>
                <td className="py-2 sm:py-4 px-2 sm:px-4 text-center"><PermissionCheck active={module.permissions.update} /></td>
                <td className="py-2 sm:py-4 px-2 sm:px-4 text-center"><PermissionCheck active={module.permissions.delete} /></td>
                <td className="py-2 sm:py-4 px-2 sm:px-4 text-center"><PermissionCheck active={module.permissions.export} /></td>

                <td className="py-2 sm:py-4 px-2 sm:px-4 text-right">
                  <button
                    style={FONTS.car_buttons}
                    className="inline-flex items-center gap-2 px-2 sm:px-3 py-1 sm:py-2 text-gray-500 hover:text-gray-900 cursor-pointer text-xs sm:text-sm"
                  >
                    <Eye className="w-4 h-4" />
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CreatePermissionGroupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

function PermissionCheck({ active }: { active: boolean }) {
  return (
    <div className="flex justify-center">
      <div
        className={`w-5 sm:w-6 h-5 sm:h-6 rounded-full flex items-center justify-center border-2 ${
          active
            ? "border-green-500 text-green-500"
            : "border-gray-200 text-gray-300"
        }`}
      >
        <Check className="w-3.5 h-3.5" strokeWidth={3} />
      </div>
    </div>
  );
}
