import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import SuperAdminClient from "../../api";

export interface PlatformUserItem {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  role: string;
  roleId?: string;
  status: string;
  is_active: boolean;
  tenant?: string;
  tenantCode?: string;
  tenantId: string;
  tenantUserId?: string;
  lastLogin?: string;
  created_at: string;
  updated_at: string;
}

interface UserState {
  items: PlatformUserItem[];
  selectedUser: PlatformUserItem | null;
  loading: boolean;
  actionLoading: boolean;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  error: string | null;
}

const initialState: UserState = {
  items: [],
  selectedUser: null,
  loading: false,
  actionLoading: false,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 1,
  error: null,
};

export const fetchPlatformUsers = createAsyncThunk(
  "users/fetchUsers",
  async (
    params: { page?: number; limit?: number; search?: string; status?: string; role?: string } | void,
    { rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.users.list(params || undefined);
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to load platform users");
    }
  }
);

export const createPlatformUser = createAsyncThunk(
  "users/createUser",
  async (
    data: { email: string; password?: string; role?: string; phone?: string; status?: string },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.users.create(data);
      dispatch(fetchPlatformUsers());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to create user");
    }
  }
);

export const updatePlatformUser = createAsyncThunk(
  "users/updateUser",
  async (
    { userId, data }: { userId: string; data: any },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.users.update(userId, data);
      dispatch(fetchPlatformUsers());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to update user");
    }
  }
);

export const togglePlatformUserStatus = createAsyncThunk(
  "users/toggleStatus",
  async (
    { userId, isActive }: { userId: string; isActive: boolean },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.users.toggleStatus(userId, isActive);
      dispatch(fetchPlatformUsers());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to toggle user status");
    }
  }
);

export const resetPlatformUserPassword = createAsyncThunk(
  "users/resetPassword",
  async (
    { userId, password }: { userId: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.users.resetPassword(userId, password);
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to reset password");
    }
  }
);

export const deletePlatformUser = createAsyncThunk(
  "users/deleteUser",
  async (userId: string, { dispatch, rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.users.delete(userId);
      dispatch(fetchPlatformUsers());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to delete user");
    }
  }
);

export const revokePlatformUserSessions = createAsyncThunk(
  "users/revokeSessions",
  async (userId: string, { rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.users.revokeSessions(userId);
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to revoke sessions");
    }
  }
);

export const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlatformUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlatformUsers.fulfilled, (state, action: any) => {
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
      .addCase(fetchPlatformUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to load platform users";
      });
  },
});

export const { setSelectedUser } = userSlice.actions;
export default userSlice.reducer;
