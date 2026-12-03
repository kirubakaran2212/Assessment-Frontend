import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import SuperAdminClient from "../../api";

interface UserProfile {
  id: string;
  email: string;
  role?: any;
  tenant_id: string;
  status: string;
}

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  otpLoading: boolean;
  error: string | null;
}

const token =
  localStorage.getItem("admin_access_token") ||
  localStorage.getItem("accessToken") ||
  localStorage.getItem("adminToken") ||
  localStorage.getItem("token");

const getSavedUser = () => {
  try {
    const raw = localStorage.getItem("admin_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const initialState: AuthState = {
  user: getSavedUser(),
  token: token || null,
  isAuthenticated: !!token,
  loading: false,
  otpLoading: false,
  error: null,
};

export const loginSuperAdmin = createAsyncThunk(
  "auth/login",
  async (credentials: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const response: any = await SuperAdminClient.auth.login(credentials);
      if (response.accessToken) {
        localStorage.setItem("admin_access_token", response.accessToken);
        localStorage.setItem("accessToken", response.accessToken);
        localStorage.setItem("adminToken", response.accessToken);
        localStorage.setItem("token", response.accessToken);
      }
      if (response.refreshToken) {
        localStorage.setItem("refreshToken", response.refreshToken);
      }
      if (response.user) {
        localStorage.setItem("admin_user", JSON.stringify(response.user));
      }
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to login");
    }
  }
);

export const signupSuperAdmin = createAsyncThunk(
  "auth/signup",
  async (
    data: { email: string; password: string; phone?: string; role?: string },
    { rejectWithValue }
  ) => {
    try {
      const response: any = await SuperAdminClient.auth.signup(data);
      if (response.accessToken) {
        localStorage.setItem("admin_access_token", response.accessToken);
        localStorage.setItem("accessToken", response.accessToken);
        localStorage.setItem("adminToken", response.accessToken);
        localStorage.setItem("token", response.accessToken);
      }
      if (response.refreshToken) {
        localStorage.setItem("refreshToken", response.refreshToken);
      }
      if (response.user) {
        localStorage.setItem("admin_user", JSON.stringify(response.user));
      }
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to sign up");
    }
  }
);

export const forgotPasswordSuperAdmin = createAsyncThunk(
  "auth/forgotPassword",
  async (email: string, { rejectWithValue }) => {
    try {
      const response: any = await SuperAdminClient.auth.forgotPassword(email);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to send OTP");
    }
  }
);

export const verifyOtpSuperAdmin = createAsyncThunk(
  "auth/verifyOtp",
  async (data: { email: string; otp: string }, { rejectWithValue }) => {
    try {
      const response: any = await SuperAdminClient.auth.verifyOtp(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Invalid OTP");
    }
  }
);

export const resetPasswordWithOtpSuperAdmin = createAsyncThunk(
  "auth/resetPasswordWithOtp",
  async (
    data: { email: string; otp: string; newPassword: string },
    { rejectWithValue }
  ) => {
    try {
      const response: any = await SuperAdminClient.auth.resetPasswordWithOtp(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to reset password");
    }
  }
);

export const fetchSuperAdminMe = createAsyncThunk(
  "auth/getMe",
  async (_, { rejectWithValue }) => {
    try {
      const response: any = await SuperAdminClient.auth.getMe();
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch profile");
    }
  }
);

export const logoutSuperAdmin = createAsyncThunk(
  "auth/logout",
  async () => {
    try {
      await SuperAdminClient.auth.logout();
    } catch {
      // ignore
    } finally {
      localStorage.removeItem("admin_access_token");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("adminToken");
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("admin_user");
      sessionStorage.removeItem("adminToken");
    }
  }
);

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("admin_access_token");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("adminToken");
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("admin_user");
      sessionStorage.removeItem("adminToken");
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginSuperAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginSuperAdmin.fulfilled, (state, action: any) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.accessToken;
        state.user = action.payload.user || null;
      })
      .addCase(loginSuperAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Invalid credentials";
      })

      // Signup
      .addCase(signupSuperAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupSuperAdmin.fulfilled, (state, action: any) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.accessToken;
        state.user = action.payload.user || null;
      })
      .addCase(signupSuperAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Sign up failed";
      })

      // OTP & Password
      .addCase(forgotPasswordSuperAdmin.pending, (state) => {
        state.otpLoading = true;
        state.error = null;
      })
      .addCase(forgotPasswordSuperAdmin.fulfilled, (state) => {
        state.otpLoading = false;
      })
      .addCase(forgotPasswordSuperAdmin.rejected, (state, action) => {
        state.otpLoading = false;
        state.error = (action.payload as string) || "Failed to send OTP";
      })

      .addCase(fetchSuperAdminMe.fulfilled, (state, action: any) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(logoutSuperAdmin.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      });
  },
});

export const { clearAuth } = authSlice.actions;
export default authSlice.reducer;
