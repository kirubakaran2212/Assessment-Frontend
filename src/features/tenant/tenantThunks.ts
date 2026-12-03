import { createAsyncThunk } from "@reduxjs/toolkit";
import SuperAdminClient from "../../api";

export const fetchTenants = createAsyncThunk(
  "tenant/fetchTenants",
  async (
    params: {
      page?: number;
      limit?: number;
      search?: string;
      status?: string;
      plan?: string;
      dbStrategy?: string;
    } | undefined,
    { rejectWithValue }
  ) => {
    try {
      const response: any = await SuperAdminClient.tenant.list(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch tenants");
    }
  }
);

export const fetchTenantStats = createAsyncThunk(
  "tenant/fetchTenantStats",
  async (_, { rejectWithValue }) => {
    try {
      const response: any = await SuperAdminClient.tenant.stats();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch tenant stats");
    }
  }
);

export const createTenant = createAsyncThunk(
  "tenant/createTenant",
  async (tenantData: any, { rejectWithValue, dispatch }) => {
    try {
      const response: any = await SuperAdminClient.tenant.create(tenantData);
      dispatch(fetchTenants(undefined));
      dispatch(fetchTenantStats());
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to create tenant");
    }
  }
);

export const updateTenant = createAsyncThunk(
  "tenant/updateTenant",
  async (
    { tenantId, data }: { tenantId: string; data: any },
    { rejectWithValue, dispatch }
  ) => {
    try {
      const response: any = await SuperAdminClient.tenant.update(tenantId, data);
      dispatch(fetchTenants(undefined));
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to update tenant");
    }
  }
);

export const toggleTenantStatus = createAsyncThunk(
  "tenant/toggleTenantStatus",
  async (
    { tenantId, isActive }: { tenantId: string; isActive: boolean },
    { rejectWithValue, dispatch }
  ) => {
    try {
      const response: any = await SuperAdminClient.tenant.updateStatus(
        tenantId,
        isActive
      );
      dispatch(fetchTenants(undefined));
      dispatch(fetchTenantStats());
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to update tenant status");
    }
  }
);

export const fetchTenantDatabase = createAsyncThunk(
  "tenant/fetchTenantDatabase",
  async (tenantId: string, { rejectWithValue }) => {
    try {
      const response: any = await SuperAdminClient.tenant.getDatabaseInfo(tenantId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch database info");
    }
  }
);

export const deleteTenant = createAsyncThunk(
  "tenant/deleteTenant",
  async (tenantId: string, { rejectWithValue, dispatch }) => {
    try {
      const response: any = await SuperAdminClient.tenant.delete(tenantId);
      dispatch(fetchTenants(undefined));
      dispatch(fetchTenantStats());
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to delete tenant");
    }
  }
);
