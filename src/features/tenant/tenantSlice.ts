import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TenantState } from "./tenantTypes";
import {
  fetchTenants,
  fetchTenantStats,
  createTenant,
  updateTenant,
  toggleTenantStatus,
  fetchTenantDatabase,
  deleteTenant,
} from "./tenantThunks";

const initialState: TenantState = {
  items: [],
  selectedTenant: null,
  databaseInfo: null,
  stats: null,
  loading: false,
  statsLoading: false,
  actionLoading: false,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 1,
  error: null,
};

export const tenantSlice = createSlice({
  name: "tenant",
  initialState,
  reducers: {
    setSelectedTenant: (state, action: PayloadAction<any>) => {
      state.selectedTenant = action.payload;
    },
    clearSelectedTenant: (state) => {
      state.selectedTenant = null;
      state.databaseInfo = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Tenants
    builder
      .addCase(fetchTenants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTenants.fulfilled, (state, action: any) => {
        state.loading = false;
        const res = action.payload;
        if (res && res.data) {
          state.items = Array.isArray(res.data) ? res.data : [];
          state.total = res.total || state.items.length;
          state.page = res.page || 1;
          state.limit = res.limit || 10;
          state.totalPages = res.totalPages || Math.ceil(state.total / state.limit) || 1;
        } else if (Array.isArray(res)) {
          state.items = res;
          state.total = res.length;
        }
      })
      .addCase(fetchTenants.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to load tenants";
      });

    // Fetch Stats
    builder
      .addCase(fetchTenantStats.pending, (state) => {
        state.statsLoading = true;
      })
      .addCase(fetchTenantStats.fulfilled, (state, action) => {
        state.statsLoading = false;
        state.stats = action.payload;
      })
      .addCase(fetchTenantStats.rejected, (state) => {
        state.statsLoading = false;
      });

    // Fetch Tenant Database
    builder
      .addCase(fetchTenantDatabase.fulfilled, (state, action) => {
        state.databaseInfo = action.payload;
      });

    // Actions
    builder
      .addCase(createTenant.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(createTenant.fulfilled, (state) => {
        state.actionLoading = false;
      })
      .addCase(createTenant.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = (action.payload as string) || "Failed to create tenant";
      })
      .addCase(updateTenant.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(updateTenant.fulfilled, (state) => {
        state.actionLoading = false;
      })
      .addCase(updateTenant.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = (action.payload as string) || "Failed to update tenant";
      })
      .addCase(toggleTenantStatus.fulfilled, (state) => {
        state.actionLoading = false;
      })
      .addCase(deleteTenant.fulfilled, (state) => {
        state.actionLoading = false;
      });
  },
});

export const { setSelectedTenant, clearSelectedTenant } = tenantSlice.actions;
export default tenantSlice.reducer;
