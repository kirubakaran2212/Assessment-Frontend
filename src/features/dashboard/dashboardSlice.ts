import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import SuperAdminClient from "../../api";

export interface DashboardMetrics {
  totalTenants: number;
  activeTenants: number;
  inactiveTenants: number;
  suspendedTenants: number;
  trialTenants: number;
  provisioningTenants: number;
  sharedDbTenants: number;
  dedicatedDbTenants: number;
  totalLicenses: number;
  monthlyRevenue: number;
  annualRevenue: number;
  planDistribution: Array<{ plan: string; count: number }>;
  statusDistribution: Array<{ status: string; count: number }>;
  tenantGrowth: Array<{ month: string; tenants: number }>;
}

export interface SystemHealthData {
  overallStatus: "HEALTHY" | "DEGRADED" | "DOWN";
  totalServices: number;
  healthyServices: number;
  database: {
    status: string;
    host: string;
    port: number;
    ssl: boolean;
  };
  redis: {
    status: string;
    host: string;
    port: number;
  };
  kafka: {
    status: string;
    host: string;
    port: number;
  };
  services: Array<{
    name: string;
    port: number;
    status: "HEALTHY" | "DEGRADED" | "DOWN";
    statusCode: number;
    latencyMs: number;
    lastChecked: string;
  }>;
}

interface DashboardState {
  metrics: DashboardMetrics | null;
  health: SystemHealthData | null;
  loading: boolean;
  healthLoading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  metrics: null,
  health: null,
  loading: false,
  healthLoading: false,
  error: null,
};

export const fetchPlatformMetrics = createAsyncThunk(
  "dashboard/fetchMetrics",
  async (_, { rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.dashboard.getMetrics();
      return res.data || res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to load platform metrics");
    }
  }
);

export const fetchSystemHealth = createAsyncThunk(
  "dashboard/fetchHealth",
  async (_, { rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.dashboard.getSystemHealth();
      return res.data || res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to load system health");
    }
  }
);

export const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlatformMetrics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlatformMetrics.fulfilled, (state, action) => {
        state.loading = false;
        state.metrics = action.payload;
      })
      .addCase(fetchPlatformMetrics.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to load metrics";
      })

      .addCase(fetchSystemHealth.pending, (state) => {
        state.healthLoading = true;
      })
      .addCase(fetchSystemHealth.fulfilled, (state, action) => {
        state.healthLoading = false;
        state.health = action.payload;
      })
      .addCase(fetchSystemHealth.rejected, (state) => {
        state.healthLoading = false;
      });
  },
});

export default dashboardSlice.reducer;
