import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import SuperAdminClient from "../../api";

export interface PlatformRoleItem {
  id: string;
  name: string;
  description?: string;
  is_active: boolean;
  permissions?: Array<{
    id: string;
    permission: {
      id: string;
      name: string;
      code: string;
      module: string;
      action: string;
      description?: string;
    };
  }>;
  created_at: string;
  updated_at: string;
}

export interface PlatformPermissionItem {
  id: string;
  name: string;
  code: string;
  module: string;
  action: string;
  description?: string;
}

interface RoleState {
  roles: PlatformRoleItem[];
  permissions: PlatformPermissionItem[];
  selectedRole: PlatformRoleItem | null;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

const initialState: RoleState = {
  roles: [],
  permissions: [],
  selectedRole: null,
  loading: false,
  actionLoading: false,
  error: null,
};

export const fetchPlatformRoles = createAsyncThunk(
  "roles/fetchRoles",
  async (_, { rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.roles.list();
      return res.data || res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to load platform roles");
    }
  }
);

export const fetchPlatformPermissions = createAsyncThunk(
  "roles/fetchPermissions",
  async (_, { rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.permissions.list();
      return res.data || res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to load permissions");
    }
  }
);

export const createPlatformRole = createAsyncThunk(
  "roles/createRole",
  async (
    data: { name: string; description?: string; permissionIds?: string[] },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.roles.create(data);
      dispatch(fetchPlatformRoles());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to create role");
    }
  }
);

export const updatePlatformRole = createAsyncThunk(
  "roles/updateRole",
  async (
    { roleId, data }: { roleId: string; data: { name?: string; description?: string } },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.roles.update(roleId, data);
      dispatch(fetchPlatformRoles());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to update role");
    }
  }
);

export const assignRolePermissions = createAsyncThunk(
  "roles/assignPermissions",
  async (
    { roleId, permissionIds }: { roleId: string; permissionIds: string[] },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.roles.assignPermissions(roleId, permissionIds);
      dispatch(fetchPlatformRoles());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to assign permissions");
    }
  }
);

export const deletePlatformRole = createAsyncThunk(
  "roles/deleteRole",
  async (roleId: string, { dispatch, rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.roles.delete(roleId);
      dispatch(fetchPlatformRoles());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to delete role");
    }
  }
);

export const roleSlice = createSlice({
  name: "roles",
  initialState,
  reducers: {
    setSelectedRole: (state, action) => {
      state.selectedRole = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlatformRoles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlatformRoles.fulfilled, (state, action) => {
        state.loading = false;
        state.roles = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchPlatformRoles.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to load roles";
      })

      .addCase(fetchPlatformPermissions.fulfilled, (state, action) => {
        state.permissions = Array.isArray(action.payload) ? action.payload : [];
      });
  },
});

export const { setSelectedRole } = roleSlice.actions;
export default roleSlice.reducer;
