import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../store/store";

export const selectTenantState = (state: RootState) => (state as any).tenant;

export const selectTenants = createSelector(
  [selectTenantState],
  (tenantState) => tenantState?.items || []
);

export const selectTenantStats = createSelector(
  [selectTenantState],
  (tenantState) => tenantState?.stats || null
);

export const selectSelectedTenant = createSelector(
  [selectTenantState],
  (tenantState) => tenantState?.selectedTenant || null
);

export const selectTenantDatabaseInfo = createSelector(
  [selectTenantState],
  (tenantState) => tenantState?.databaseInfo || null
);

export const selectTenantsLoading = createSelector(
  [selectTenantState],
  (tenantState) => tenantState?.loading || false
);

export const selectTenantStatsLoading = createSelector(
  [selectTenantState],
  (tenantState) => tenantState?.statsLoading || false
);

export const selectTenantActionLoading = createSelector(
  [selectTenantState],
  (tenantState) => tenantState?.actionLoading || false
);

export const selectTenantTotal = createSelector(
  [selectTenantState],
  (tenantState) => tenantState?.total || 0
);

export const selectTenantPagination = createSelector(
  [selectTenantState],
  (tenantState) => ({
    page: tenantState?.page || 1,
    limit: tenantState?.limit || 10,
    totalPages: tenantState?.totalPages || 1,
  })
);
