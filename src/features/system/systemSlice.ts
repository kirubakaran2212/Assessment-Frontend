import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import SuperAdminClient from "../../api";

export interface MaintenanceState {
  isActive: boolean;
  message: string;
  startTime: string | null;
  endTime: string | null;
  allowedRoles: string[];
}

export interface PlatformSettings {
  platformName: string;
  supportEmail: string;
  defaultCurrency: string;
  defaultTimezone: string;
  maxFreeTrialDays: number;
  enforceMfaForAdmins: boolean;
  sessionTimeoutMinutes: number;
  allowSelfRegistration: boolean;
  enableAuditLogging: boolean;
}

interface SystemSliceState {
  maintenance: MaintenanceState | null;
  settings: PlatformSettings | null;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

const initialState: SystemSliceState = {
  maintenance: null,
  settings: null,
  loading: false,
  actionLoading: false,
  error: null,
};

export const fetchMaintenanceState = createAsyncThunk(
  "system/fetchMaintenance",
  async (_, { rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.system.getMaintenance();
      return res.data || res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to load maintenance state");
    }
  }
);

export const updateMaintenanceState = createAsyncThunk(
  "system/updateMaintenance",
  async (
    data: {
      isActive: boolean;
      message?: string;
      startTime?: string;
      endTime?: string;
      allowedRoles?: string[];
    },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.system.setMaintenance(data);
      dispatch(fetchMaintenanceState());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to update maintenance state");
    }
  }
);

export const fetchPlatformSettings = createAsyncThunk(
  "system/fetchSettings",
  async (_, { rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.system.getSettings();
      return res.data || res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to load platform settings");
    }
  }
);

export const savePlatformSettings = createAsyncThunk(
  "system/saveSettings",
  async (settings: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.system.updateSettings(settings);
      dispatch(fetchPlatformSettings());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to save platform settings");
    }
  }
);

export const systemSlice = createSlice({
  name: "system",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMaintenanceState.fulfilled, (state, action) => {
        state.maintenance = action.payload;
      })
      .addCase(fetchPlatformSettings.fulfilled, (state, action) => {
        state.settings = action.payload;
      });
  },
});

export default systemSlice.reducer;
