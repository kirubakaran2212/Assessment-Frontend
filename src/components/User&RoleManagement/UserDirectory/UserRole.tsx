import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../../../store/store";
import {
  fetchPlatformUsers,
  createPlatformUser,
  updatePlatformUser,
  togglePlatformUserStatus,
  resetPlatformUserPassword,
  deletePlatformUser,
  revokePlatformUserSessions,
  type PlatformUserItem,
} from "../../../features/users/userSlice";
import {
  fetchPlatformRoles,
  fetchPlatformPermissions,
  createPlatformRole,
  deletePlatformRole,
} from "../../../features/roles/roleSlice";
import {
  Search,
  Plus,
  Shield,
  Key,
  Users,
  UserCheck,
  UserX,
  Trash2,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  X,
  UserPlus,
  LogOut,
} from "lucide-react";
import { toast } from "react-toastify";
import EmptyState from "../../common/EmptyState";

export default function UserManagementDashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const navigate = useNavigate();

  const { items: users, total, page, limit, totalPages, loading } =
    useSelector((state: RootState) => state.users);
  const { roles, permissions, loading: rolesLoading } = useSelector(
    (state: RootState) => state.roles
  );

  // Sync tab with URL route
  const getTabFromPath = () => {
    if (location.pathname.includes("/users/role")) return "roles";
    if (location.pathname.includes("/users/permissions")) return "permissions";
    return "users";
  };

  const activeTab = getTabFromPath();

  const handleTabChange = (tab: "users" | "roles" | "permissions") => {
    if (tab === "users") navigate("/users/user-directory");
    else if (tab === "roles") navigate("/users/role");
    else if (tab === "permissions") navigate("/users/permissions");
  };

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modals
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [isEditUserOpen, setIsEditUserOpen] = useState(false);
  const [isResetPasswordOpen, setIsResetPasswordOpen] = useState(false);
  const [isAddRoleOpen, setIsAddRoleOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<PlatformUserItem | null>(null);

  // Form State: User
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userRole, setUserRole] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Form State: Role
  const [roleName, setRoleName] = useState("");
  const [roleDesc, setRoleDesc] = useState("");
  const [selectedPermIds, setSelectedPermIds] = useState<string[]>([]);

  const loadUsers = useCallback(() => {
    dispatch(
      fetchPlatformUsers({
        page: currentPage,
        limit: pageSize,
        search: search.trim() || undefined,
        status: statusFilter !== "all" ? statusFilter : undefined,
        role: roleFilter !== "all" ? roleFilter : undefined,
      })
    );
  }, [dispatch, currentPage, pageSize, search, statusFilter, roleFilter]);

  useEffect(() => {
    loadUsers();
    dispatch(fetchPlatformRoles());
    dispatch(fetchPlatformPermissions());
  }, [loadUsers, dispatch]);

  // Handle User Actions
  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userEmail.trim()) {
      toast.error("Email is required");
      return;
    }
    try {
      await dispatch(
        createPlatformUser({
          email: userEmail.trim(),
          password: userPassword || "SuperAdmin@123",
          phone: userPhone,
          role: userRole || undefined,
          status: "ACTIVE",
        })
      ).unwrap();
      toast.success("Platform user created successfully");
      setIsAddUserOpen(false);
      setUserEmail("");
      setUserPassword("");
      setUserPhone("");
    } catch (err: any) {
      toast.error(err || "Failed to create user");
    }
  };

  const handleToggleStatus = async (user: PlatformUserItem) => {
    const nextStatus = !user.is_active;
    try {
      await dispatch(
        togglePlatformUserStatus({ userId: user.id, isActive: nextStatus })
      ).unwrap();
      toast.success(`User is now ${nextStatus ? "Active" : "Inactive"}`);
    } catch (err: any) {
      toast.error(err || "Failed to toggle status");
    }
  };

  const handleRevokeSessions = async (userId: string) => {
    if (window.confirm("Are you sure you want to revoke all active sessions for this user?")) {
      try {
        await dispatch(revokePlatformUserSessions(userId)).unwrap();
        toast.success("Active sessions revoked successfully");
      } catch (err: any) {
        toast.error(err || "Failed to revoke sessions");
      }
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !newPassword) return;
    try {
      await dispatch(
        resetPlatformUserPassword({
          userId: selectedUser.id,
          password: newPassword,
        })
      ).unwrap();
      toast.success("Password reset successfully");
      setIsResetPasswordOpen(false);
      setNewPassword("");
    } catch (err: any) {
      toast.error(err || "Failed to reset password");
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this platform user?")) {
      try {
        await dispatch(deletePlatformUser(id)).unwrap();
        toast.success("User deleted successfully");
      } catch (err: any) {
        toast.error(err || "Failed to delete user");
      }
    }
  };

  // Handle Role Actions
  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleName.trim()) {
      toast.error("Role Name is required");
      return;
    }
    try {
      await dispatch(
        createPlatformRole({
          name: roleName.trim().toUpperCase(),
          description: roleDesc,
          permissionIds: selectedPermIds,
        })
      ).unwrap();
      toast.success("Platform role created successfully");
      setIsAddRoleOpen(false);
      setRoleName("");
      setRoleDesc("");
      setSelectedPermIds([]);
    } catch (err: any) {
      toast.error(err || "Failed to create role");
    }
  };

  const handleDeleteRole = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this role?")) {
      try {
        await dispatch(deletePlatformRole(id)).unwrap();
        toast.success("Role deleted successfully");
      } catch (err: any) {
        toast.error(err || "Failed to delete role");
      }
    }
  };

  const togglePermSelection = (permId: string) => {
    setSelectedPermIds((prev) =>
      prev.includes(permId) ? prev.filter((p) => p !== permId) : [...prev, permId]
    );
  };

  return (
    <div className="p-5 space-y-5 bg-slate-50/50 min-h-screen text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Users className="text-red-600 w-5 h-5" /> Platform Users & RBAC Governance
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Administer global Super Admins, platform roles, and granular security permissions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadUsers}
            disabled={loading}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-200 cursor-pointer"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Refresh
          </button>

          {activeTab === "users" && (
            <button
              onClick={() => {
                setUserEmail("");
                setUserPassword("");
                setUserPhone("");
                setUserRole(roles[0]?.id || "");
                setIsAddUserOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-sm cursor-pointer"
            >
              <Plus size={14} /> Add Platform User
            </button>
          )}

          {activeTab === "roles" && (
            <button
              onClick={() => {
                setRoleName("");
                setRoleDesc("");
                setSelectedPermIds([]);
                setIsAddRoleOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-sm cursor-pointer"
            >
              <Plus size={14} /> Create Platform Role
            </button>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Total Platform Users</span>
            <div className="text-xl font-bold text-slate-900 mt-0.5">{total}</div>
          </div>
          <div className="p-2 bg-red-50 text-red-600 rounded-lg">
            <Users size={18} />
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Configured Roles</span>
            <div className="text-xl font-bold text-slate-900 mt-0.5">{roles.length}</div>
          </div>
          <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
            <Shield size={18} />
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">System Permissions</span>
            <div className="text-xl font-bold text-slate-900 mt-0.5">{permissions.length}</div>
          </div>
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <Key size={18} />
          </div>
        </div>
      </div>

      {/* Synchronized Tabs with Route URLs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => handleTabChange("users")}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
            activeTab === "users"
              ? "bg-red-50 text-red-700 border border-red-200 font-semibold"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          User Directory ({total})
        </button>
        <button
          onClick={() => handleTabChange("roles")}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
            activeTab === "roles"
              ? "bg-red-50 text-red-700 border border-red-200 font-semibold"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Role Management ({roles.length})
        </button>
        <button
          onClick={() => handleTabChange("permissions")}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
            activeTab === "permissions"
              ? "bg-red-50 text-red-700 border border-red-200 font-semibold"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Permission Registry ({permissions.length})
        </button>
      </div>

      {/* TAB 1: USERS DIRECTORY */}
      {activeTab === "users" && (
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden space-y-3 p-4">
          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
              <input
                type="text"
                placeholder="Search email or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:border-red-500 focus:bg-white outline-none"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-xs py-1.5 px-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>

          {/* Compact Table / Empty State */}
          {users.length === 0 && !loading ? (
            <EmptyState
              icon={UserPlus}
              title="No Platform Users Found"
              description="There are currently no platform users matching the query."
              actionLabel="Add Platform User"
              onAction={() => {
                setUserEmail("");
                setUserPassword("");
                setUserPhone("");
                setUserRole(roles[0]?.id || "");
                setIsAddUserOpen(true);
              }}
            />
          ) : (
            <div className="overflow-x-auto border border-slate-100 rounded-lg">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[11px] font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3.5">User Identity</th>
                    <th className="py-2.5 px-3.5">Organization / Tenant</th>
                    <th className="py-2.5 px-3.5">User Type</th>
                    <th className="py-2.5 px-3.5">Status</th>
                    <th className="py-2.5 px-3.5">Last Login</th>
                    <th className="py-2.5 px-3.5">Created At</th>
                    <th className="py-2.5 px-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-2.5 px-3.5">
                        <div className="font-medium text-slate-900">{u.email}</div>
                        {u.name && u.name !== u.email && (
                          <div className="text-[11px] text-slate-500">{u.name}</div>
                        )}
                        {u.phone && <div className="text-[10px] text-slate-400">{u.phone}</div>}
                      </td>
                      <td className="py-2.5 px-3.5">
                        <div className="font-medium text-slate-800">{u.tenant || "Platform"}</div>
                        {u.tenantCode && (
                          <span className="inline-block mt-0.5 px-1.5 py-0.5 text-[10px] font-mono bg-slate-100 text-slate-600 rounded">
                            {u.tenantCode}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3.5">
                        <span className="px-2 py-0.5 text-[10px] font-semibold bg-purple-50 text-purple-700 border border-purple-200 rounded-md">
                          {u.role}
                        </span>
                      </td>
                      <td className="py-2.5 px-3.5">
                        <span
                          className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${
                            u.is_active
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-slate-100 text-slate-600 border border-slate-200"
                          }`}
                        >
                          {u.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-2.5 px-3.5 text-[11px] text-slate-500">
                        {u.lastLogin ? new Date(u.lastLogin).toLocaleString() : "Never"}
                      </td>
                      <td className="py-2.5 px-3.5 text-[11px] text-slate-500">
                        {u.created_at ? new Date(u.created_at).toLocaleDateString() : "-"}
                      </td>
                      <td className="py-2.5 px-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleToggleStatus(u)}
                            className={`p-1 rounded cursor-pointer ${
                              u.is_active
                                ? "text-emerald-600 hover:bg-emerald-50"
                                : "text-slate-400 hover:bg-slate-100"
                            }`}
                            title={u.is_active ? "Deactivate User" : "Activate User"}
                          >
                            {u.is_active ? <UserCheck size={14} /> : <UserX size={14} />}
                          </button>
                          <button
                            onClick={() => handleRevokeSessions(u.id)}
                            className="p-1 text-slate-400 hover:text-amber-600 rounded hover:bg-amber-50 cursor-pointer"
                            title="Revoke Active Sessions"
                          >
                            <LogOut size={14} />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedUser(u);
                              setNewPassword("");
                              setIsResetPasswordOpen(true);
                            }}
                            className="p-1 text-slate-500 hover:text-red-600 rounded hover:bg-slate-100 cursor-pointer"
                            title="Reset Password"
                          >
                            <Key size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="p-1 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 cursor-pointer"
                            title="Delete User"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {users.length > 0 && (
            <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
              <span>
                Showing {(currentPage - 1) * pageSize + 1} to{" "}
                {Math.min(currentPage * pageSize, total)} of {total} users
              </span>
              <div className="flex items-center gap-1">
                <button
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="p-1.5 border border-slate-200 rounded hover:bg-slate-100 disabled:opacity-40"
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="px-2 font-medium text-slate-700">
                  {currentPage} / {totalPages || 1}
                </span>
                <button
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="p-1.5 border border-slate-200 rounded hover:bg-slate-100 disabled:opacity-40"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ROLE MANAGEMENT */}
      {activeTab === "roles" && (
        <div className="space-y-4">
          {roles.length === 0 && !rolesLoading ? (
            <EmptyState
              icon={Shield}
              title="No Roles Configured"
              description="Configure roles to define authority and assign permissions."
              actionLabel="Create Role"
              onAction={() => setIsAddRoleOpen(true)}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {roles.map((r) => (
                <div
                  key={r.id}
                  className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-4 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                        {r.name}
                      </span>
                      <button
                        onClick={() => handleDeleteRole(r.id)}
                        className="p-1 text-slate-400 hover:text-red-600 rounded"
                        title="Delete Role"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      {r.description || "Platform access role with customized permissions"}
                    </p>
                    <div className="mt-3 text-xs text-slate-600">
                      <span className="font-semibold">{r.permissions?.length || 0}</span> Permissions Attached
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-400">
                    Created: {new Date(r.created_at).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PERMISSIONS REGISTRY */}
      {activeTab === "permissions" && (
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-4 space-y-3">
          <div className="text-xs text-slate-500 mb-2">
            Centralized permissions catalog defining granular access tokens across all services
          </div>

          {permissions.length === 0 ? (
            <EmptyState
              icon={Key}
              title="No Permissions Registered"
              description="Platform security permissions catalog is currently empty."
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {permissions.map((p) => (
                <div
                  key={p.id}
                  className="p-2.5 rounded-lg border border-slate-200/70 bg-slate-50/50 flex flex-col justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-800 truncate" title={p.code}>
                      {p.code}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{p.name || p.code}</div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[10px]">
                    <span className="px-1.5 py-0.5 bg-slate-200 text-slate-700 rounded uppercase font-mono">
                      {p.module}
                    </span>
                    <span className="text-red-600 font-semibold uppercase">{p.action}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modal: Add User */}
      {isAddUserOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/60">
              <h3 className="text-sm font-bold text-slate-900">Add Platform User</h3>
              <button
                onClick={() => setIsAddUserOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="p-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="admin@platform.io"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Initial Password</label>
                <input
                  type="password"
                  required
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone (Optional)</label>
                <input
                  type="text"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Assigned Role</label>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none bg-white"
                >
                  <option value="">Default Admin</option>
                  {roles.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddUserOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-md transition shadow-xs cursor-pointer"
                >
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Reset Password */}
      {isResetPasswordOpen && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/60">
              <h3 className="text-sm font-bold text-slate-900">Reset User Password</h3>
              <button
                onClick={() => setIsResetPasswordOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleResetPassword} className="p-4 space-y-3.5">
              <p className="text-xs text-slate-500">
                Setting a new password for <span className="font-semibold text-slate-800">{selectedUser.email}</span>.
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">New Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsResetPasswordOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-md transition shadow-xs cursor-pointer"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Create Role */}
      {isAddRoleOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/60">
              <h3 className="text-sm font-bold text-slate-900">Create Platform Role</h3>
              <button
                onClick={() => setIsAddRoleOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateRole} className="p-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Role Name</label>
                <input
                  type="text"
                  required
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  placeholder="e.g. BILLING_ADMIN"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 uppercase outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
                <input
                  type="text"
                  value={roleDesc}
                  onChange={(e) => setRoleDesc(e.target.value)}
                  placeholder="Describe scope of authority"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Attach Permissions ({selectedPermIds.length} selected)
                </label>
                <div className="max-h-48 overflow-y-auto border border-slate-200 rounded-md p-2 space-y-1 bg-slate-50">
                  {permissions.map((p) => (
                    <label
                      key={p.id}
                      className="flex items-center gap-2 text-xs text-slate-700 p-1 hover:bg-white rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedPermIds.includes(p.id)}
                        onChange={() => togglePermSelection(p.id)}
                        className="w-3.5 h-3.5 rounded text-red-600"
                      />
                      <span className="font-mono text-[11px]">{p.code}</span>
                      <span className="text-[10px] text-slate-400">({p.module})</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddRoleOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-md transition shadow-xs cursor-pointer"
                >
                  Save Role
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
