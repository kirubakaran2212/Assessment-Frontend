import HttpClient from "./httpClient";

export const SuperAdminClient = {
  // ================= 1. PLATFORM AUTH & USERS =================
  auth: {
    login: (credentials: { email: string; password: string }) =>
      HttpClient.post("/api/auth/platform/user/login", credentials),
    signup: (data: { email: string; password: string; phone?: string; role?: string }) =>
      HttpClient.post("/api/auth/platform/user/signup", data),
    forgotPassword: (email: string) =>
      HttpClient.post("/api/auth/platform/user/forgot-password", { email }),
    verifyOtp: (data: { email: string; otp: string }) =>
      HttpClient.post("/api/auth/platform/user/verify-otp", data),
    resetPasswordWithOtp: (data: { email: string; otp: string; newPassword: string }) =>
      HttpClient.post("/api/auth/platform/user/reset-password-otp", data),
    getMe: () => HttpClient.get("/api/auth/platform/user/me"),
    logout: () => HttpClient.post("/api/auth/platform/user/logout"),
    refreshToken: (refreshToken: string) =>
      HttpClient.post("/api/auth/platform/user/refresh", { refreshToken }),
  },

  users: {
    list: (params?: {
      page?: number;
      limit?: number;
      search?: string;
      status?: string;
      role?: string;
    }) => HttpClient.get("/api/auth/platform/user", params),
    getById: (userId: string) =>
      HttpClient.get(`/api/auth/platform/user/${userId}`),
    create: (data: {
      email: string;
      password?: string;
      role?: string;
      phone?: string;
      status?: string;
    }) => HttpClient.post("/api/auth/platform/user/create-user", data),
    update: (userId: string, data: any) =>
      HttpClient.patch(`/api/auth/platform/user/${userId}`, data),
    toggleStatus: (userId: string, isActive: boolean) =>
      HttpClient.patch(`/api/auth/platform/user/${userId}/status`, { isActive }),
    resetPassword: (userId: string, password: string) =>
      HttpClient.post(`/api/auth/platform/user/${userId}/reset-password`, {
        password,
      }),
    delete: (userId: string) =>
      HttpClient.delete(`/api/auth/platform/user/${userId}`),
    revokeSessions: (userId: string) =>
      HttpClient.post(`/api/auth/platform/user/${userId}/revoke-sessions`),
  },

  // ================= 2. PLATFORM ROLES & PERMISSIONS =================
  roles: {
    list: () => HttpClient.get("/api/auth/platform/role_permission/role"),
    getById: (roleId: string) =>
      HttpClient.get(`/api/auth/platform/role_permission/role/${roleId}`),
    create: (data: { name: string; description?: string; permissionIds?: string[] }) =>
      HttpClient.post("/api/auth/platform/role_permission/role/create", data),
    update: (roleId: string, data: { name?: string; description?: string }) =>
      HttpClient.put(`/api/auth/platform/role_permission/role/${roleId}`, data),
    delete: (roleId: string) =>
      HttpClient.delete(`/api/auth/platform/role_permission/role/${roleId}`),
    assignPermissions: (roleId: string, permissionIds: string[]) =>
      HttpClient.post(
        `/api/auth/platform/role_permission/role/${roleId}/permissions`,
        { permissionIds }
      ),
    removePermissions: (roleId: string, permissionIds: string[]) =>
      HttpClient.delete(
        `/api/auth/platform/role_permission/role/${roleId}/permissions`,
        { data: { permissionIds } }
      ),
  },

  permissions: {
    list: () => HttpClient.get("/api/auth/platform/role_permission/permission"),
    getById: (permId: string) =>
      HttpClient.get(`/api/auth/platform/role_permission/permission/${permId}`),
    getByModule: (module: string) =>
      HttpClient.get(
        `/api/auth/platform/role_permission/permission/module/${module}`
      ),
    create: (data: {
      name: string;
      code: string;
      module: string;
      action: string;
      description?: string;
    }) =>
      HttpClient.post("/api/auth/platform/role_permission/permission/create", data),
  },

  // ================= 3. SUBSCRIPTIONS & PLANS =================
  subscriptions: {
    getPlans: () => HttpClient.get("/api/auth/platform/subscription/plans"),
    getPlanById: (planId: string) =>
      HttpClient.get(`/api/auth/platform/subscription/plans/${planId}`),
    createPlan: (data: {
      code: string;
      name?: string;
      description?: string;
      price: number;
      currency: string;
    }) => HttpClient.post("/api/auth/platform/subscription/create-plan", data),
    updatePlan: (planId: string, data: any) =>
      HttpClient.patch(`/api/auth/platform/subscription/plans/${planId}`, data),
    deletePlan: (planId: string) =>
      HttpClient.delete(`/api/auth/platform/subscription/plans/${planId}`),

    getFeatures: () => HttpClient.get("/api/auth/platform/subscription/features"),
    createFeature: (data: {
      code: string;
      name?: string;
      type: "BOOLEAN" | "LIMIT";
      description?: string;
      category?: string;
    }) => HttpClient.post("/api/auth/platform/subscription/create-feature", data),
    updateFeature: (featureId: string, data: any) =>
      HttpClient.patch(
        `/api/auth/platform/subscription/features/${featureId}`,
        data
      ),
    deleteFeature: (featureId: string) =>
      HttpClient.delete(`/api/auth/platform/subscription/features/${featureId}`),

    createPlanVersion: (planId: string, data: any) =>
      HttpClient.post(
        `/api/auth/platform/subscription/create-plan-version/${planId}`,
        data
      ),
    attachFeatures: (data: {
      planVersionId: string;
      features: Array<{ featureId: string; limitValue?: number | null }>;
    }) => HttpClient.post("/api/auth/platform/subscription/attach-features", data),
  },

  // ================= 4. PLATFORM MODULES =================
  modules: {
    list: () => HttpClient.get("/api/auth/platform/module"),
    getById: (moduleId: string) =>
      HttpClient.get(`/api/auth/platform/module/${moduleId}`),
    create: (data: {
      name: string;
      code: string;
      description?: string;
      icon?: string;
      display_order?: number;
      dependencies?: string[];
      is_active?: boolean;
    }) => HttpClient.post("/api/auth/platform/module/create", data),
    update: (moduleId: string, data: any) =>
      HttpClient.patch(`/api/auth/platform/module/${moduleId}`, data),
    toggleStatus: (moduleId: string, isActive: boolean) =>
      HttpClient.patch(`/api/auth/platform/module/${moduleId}/status`, {
        isActive,
      }),
    delete: (moduleId: string) =>
      HttpClient.delete(`/api/auth/platform/module/${moduleId}`),
  },

  // ================= 5. TENANT MANAGEMENT =================
  tenant: {
    list: (params?: {
      page?: number;
      limit?: number;
      search?: string;
      status?: string;
      plan?: string;
      dbStrategy?: string;
    }) => HttpClient.get("/api/tenant", params),

    stats: () => HttpClient.get("/api/tenant/stats"),

    getById: (tenantId: string) => HttpClient.get(`/api/tenant/${tenantId}`),

    getByDomain: (domain: string) =>
      HttpClient.get(`/api/tenant/domain/${domain}`),

    create: (data: {
      tenantName: string;
      tenantCode: string;
      domain: string;
      password: string;
      companyName: string;
      companyEmail: string;
      industry: string;
      currency: string;
      companyPhone: string;
      country: string;
      timeZone?: string;
      role?: string;
      dbStrategy?: string;
      plan?: string;
      billingCycle?: string;
      licenses?: number;
      enabledModules?: string[];
    }) => HttpClient.post("/api/tenant/create", data),

    update: (tenantId: string, data: any) =>
      HttpClient.patch(`/api/tenant/${tenantId}`, data),

    updateStatus: (tenantId: string, isActive: boolean) =>
      HttpClient.patch(`/api/tenant/${tenantId}/status`, { isActive }),

    getDatabaseInfo: (tenantId: string) =>
      HttpClient.get(`/api/tenant/${tenantId}/database`),

    delete: (tenantId: string) => HttpClient.delete(`/api/tenant/${tenantId}`),
  },

  // ================= 6. PLATFORM DASHBOARD & SYSTEM HEALTH =================
  dashboard: {
    getMetrics: () => HttpClient.get("/api/tenant/platform/dashboard-metrics"),
    getSystemHealth: () => HttpClient.get("/api/tenant/platform/system-health"),
  },

  system: {
    getMaintenance: () => HttpClient.get("/api/tenant/platform/maintenance"),
    setMaintenance: (data: {
      isActive: boolean;
      message?: string;
      startTime?: string;
      endTime?: string;
      allowedRoles?: string[];
    }) => HttpClient.post("/api/tenant/platform/maintenance", data),
    getSettings: () => HttpClient.get("/api/tenant/platform/settings"),
    updateSettings: (settings: Record<string, any>) =>
      HttpClient.post("/api/tenant/platform/settings", settings),
  },

  // ================= 7. PLATFORM PAYMENTS & REVENUE =================
  payment: {
    getTransactions: (params?: {
      tenantId?: string;
      status?: string;
      gateway?: string;
      search?: string;
      page?: number;
      limit?: number;
    }) => HttpClient.get("/api/payment/platform/transactions", params),
    getStats: () => HttpClient.get("/api/payment/platform/stats"),
    refund: (id: string, reason?: string) =>
      HttpClient.post(`/api/payment/platform/refund/${id}`, { reason }),
    getConfig: () => HttpClient.get("/api/payment/platform/config"),
    updateConfig: (config: any) =>
      HttpClient.put("/api/payment/platform/config", config),
  },
};

export default SuperAdminClient;
