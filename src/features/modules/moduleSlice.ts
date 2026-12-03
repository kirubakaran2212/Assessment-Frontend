import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import SuperAdminClient from "../../api";

export interface PlatformModuleItem {
  id: string;
  name: string;
  code: string;
  description?: string;
  icon?: string;
  display_order: number;
  dependencies?: string[];
  is_active: boolean;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
}

interface ModuleState {
  items: PlatformModuleItem[];
  selectedModule: PlatformModuleItem | null;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

const initialState: ModuleState = {
  items: [],
  selectedModule: null,
  loading: false,
  actionLoading: false,
  error: null,
};

export const fetchPlatformModules = createAsyncThunk(
  "modules/fetchModules",
  async (_, { rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.modules.list();
      return res.data || res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to load platform modules");
    }
  }
);

export const createPlatformModule = createAsyncThunk(
  "modules/createModule",
  async (
    data: {
      name: string;
      code: string;
      description?: string;
      icon?: string;
      display_order?: number;
      dependencies?: string[];
      is_active?: boolean;
    },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.modules.create(data);
      dispatch(fetchPlatformModules());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to create module");
    }
  }
);

export const updatePlatformModule = createAsyncThunk(
  "modules/updateModule",
  async (
    { moduleId, data }: { moduleId: string; data: any },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.modules.update(moduleId, data);
      dispatch(fetchPlatformModules());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to update module");
    }
  }
);

export const toggleModuleStatus = createAsyncThunk(
  "modules/toggleStatus",
  async (
    { moduleId, isActive }: { moduleId: string; isActive: boolean },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.modules.toggleStatus(moduleId, isActive);
      dispatch(fetchPlatformModules());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to toggle module status");
    }
  }
);

export const deletePlatformModule = createAsyncThunk(
  "modules/deleteModule",
  async (moduleId: string, { dispatch, rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.modules.delete(moduleId);
      dispatch(fetchPlatformModules());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to delete module");
    }
  }
);

export const moduleSlice = createSlice({
  name: "modules",
  initialState,
  reducers: {
    setSelectedModule: (state, action) => {
      state.selectedModule = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlatformModules.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlatformModules.fulfilled, (state, action) => {
        state.loading = false;
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchPlatformModules.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to load modules";
      });
  },
});

export const { setSelectedModule } = moduleSlice.actions;
export default moduleSlice.reducer;
