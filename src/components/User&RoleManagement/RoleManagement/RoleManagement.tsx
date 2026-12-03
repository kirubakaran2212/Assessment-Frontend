"use client";

import { useState, type JSXElementConstructor, type Key, type ReactElement, type ReactNode, type ReactPortal } from "react";
import { Eye, Shield, Plus } from "lucide-react";
import { CreateRoleModal } from "./Createuser";
import { useSelector } from "react-redux";
import { selectRoles } from "../Redux/rolesSlice";

import { COLORS, FONTS } from "../../../constant/index";

export function RoleManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const roles = useSelector(selectRoles);

  return (
    <div className="">
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center text-white px-4 py-2 rounded-md hover:bg-gray-800 shadow-sm cursor-pointer"
          style={{
            backgroundColor: COLORS.button_black,
            fontFamily: FONTS.button_Text.fontFamily,
            fontWeight: FONTS.button_Text.fontWeight,
            fontSize: FONTS.button_Text.fontSize,
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Role
        </button>
      </div>

      <div
        className="p-4 border rounded-xl shadow-sm"
        style={{ backgroundColor: "#F9FAFB", borderColor: COLORS.sidebar_red }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role: { name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; scope: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; description: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; usersAssigned: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; dataAccess: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; permissions: any[]; }, index: Key | null | undefined) => (
            <div
              key={index}
              className="border p-6 bg-white shadow-sm hover:shadow-md transition-shadow rounded-xl cursor-pointer"
              style={{ borderColor: COLORS.sidebar_red }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: "#DBEAFE" }}
                  >
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3
                      className="text-gray-900"
                      style={{
                        fontFamily: FONTS.card_headers.fontFamily,
                        fontWeight: FONTS.card_headers.fontWeight,
                        fontSize: FONTS.card_headers.fontSize,
                      }}
                    >
                      {role.name}
                    </h3>

                    <span
                      className="mt-1 inline-block px-2 py-1 rounded text-xs font-medium"
                      style={{
                        backgroundColor:
                          role.scope === "Global" ? "#F3E8FF" : "#DBEAFE",
                        color:
                          role.scope === "Global" ? "#9333EA" : "#1D4ED8",
                        fontFamily: FONTS.Table_Body.fontFamily,
                      }}
                    >
                      {role.scope}
                    </span>
                  </div>
                </div>
              </div>

              <p
                className="text-sm text-gray-600 mb-4"
                style={{
                  fontFamily: FONTS.headers_description.fontFamily,
                  fontSize: FONTS.headers_description.fontSize,
                }}
              >
                {role.description}
              </p>

              <div className="grid grid-cols-1 gap-4 mb-4">
                <div className="flex items-center justify-between">
                  <div
                    className="text-xs text-gray-500"
                    style={{ fontFamily: FONTS.card_subDescripription.fontFamily }}
                  >
                    User Assigned
                  </div>
                  <div
                    className="text-sm font-semibold text-gray-900"
                    style={{
                      fontFamily: FONTS.card_Numbers.fontFamily,
                      fontSize: FONTS.card_Numbers.fontSize,
                    }}
                  >
                    {role.usersAssigned}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div
                    className="text-xs text-gray-500"
                    style={{ fontFamily: FONTS.card_subDescripription.fontFamily }}
                  >
                    Data Access
                  </div>
                  <span
                    className="text-xs px-2 py-1 border rounded"
                    style={{
                      borderColor: "#D1D5DB",
                      fontFamily: FONTS.Table_Body.fontFamily,
                    }}
                  >
                    {role.dataAccess}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {role.permissions.map((permission: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined, idx: Key | null | undefined) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 border rounded text-gray-700"
                    style={{
                      borderColor: "#D1D5DB",
                      fontFamily: FONTS.Table_Body.fontFamily,
                    }}
                  >
                    {permission}
                  </span>
                ))}
              </div>

              <button
                className="w-full flex items-center justify-center border rounded py-2 shadow-sm cursor-pointer hover:bg-gray-100 transition-colors"
                style={{
                  backgroundColor: "#F9FAFB",
                  borderColor: COLORS.sidebar_red,
                  fontFamily: FONTS.button_Text.fontFamily,
                }}
              >
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>

      <CreateRoleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
