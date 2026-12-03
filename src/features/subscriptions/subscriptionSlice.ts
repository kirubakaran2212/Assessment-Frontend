import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import SuperAdminClient from "../../api";

export interface PlanFeature {
  id: string;
  limit_value: number | null;
  feature: {
    id: string;
    code: string;
    name?: string;
    type: string;
    category?: string;
    description?: string;
  };
}

export interface PlanVersion {
  id: string;
  version: number;
  price: number;
  billing_cycle: "MONTHLY" | "YEARLY";
  features: PlanFeature[];
}

export interface SubscriptionPlan {
  id: string;
  code: string;
  name?: string;
  description?: string;
  price: number;
  currency: string;
  is_active: boolean;
  is_deleted: boolean;
  versions?: PlanVersion[];
  created_at: string;
  updated_at: string;
}

export interface FeatureItem {
  id: string;
  code: string;
  name?: string;
  type: "BOOLEAN" | "LIMIT";
  category?: string;
  description?: string;
}

interface SubscriptionState {
  plans: SubscriptionPlan[];
  features: FeatureItem[];
  selectedPlan: SubscriptionPlan | null;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

const initialState: SubscriptionState = {
  plans: [],
  features: [],
  selectedPlan: null,
  loading: false,
  actionLoading: false,
  error: null,
};

export const fetchSubscriptionPlans = createAsyncThunk(
  "subscription/fetchPlans",
  async (_, { rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.subscriptions.getPlans();
      return res.data || res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to load subscription plans");
    }
  }
);

export const fetchPlatformFeatures = createAsyncThunk(
  "subscription/fetchFeatures",
  async (_, { rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.subscriptions.getFeatures();
      return res.data || res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to load features");
    }
  }
);

export const createSubscriptionPlan = createAsyncThunk(
  "subscription/createPlan",
  async (
    data: { code: string; name?: string; description?: string; price: number; currency: string },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.subscriptions.createPlan(data);
      dispatch(fetchSubscriptionPlans());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to create plan");
    }
  }
);

export const updateSubscriptionPlan = createAsyncThunk(
  "subscription/updatePlan",
  async (
    { planId, data }: { planId: string; data: any },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.subscriptions.updatePlan(planId, data);
      dispatch(fetchSubscriptionPlans());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to update plan");
    }
  }
);

export const deleteSubscriptionPlan = createAsyncThunk(
  "subscription/deletePlan",
  async (planId: string, { dispatch, rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.subscriptions.deletePlan(planId);
      dispatch(fetchSubscriptionPlans());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to delete plan");
    }
  }
);

export const createPlatformFeature = createAsyncThunk(
  "subscription/createFeature",
  async (
    data: { code: string; name?: string; type: "BOOLEAN" | "LIMIT"; description?: string; category?: string },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res: any = await SuperAdminClient.subscriptions.createFeature(data);
      dispatch(fetchPlatformFeatures());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to create feature");
    }
  }
);

export const deletePlatformFeature = createAsyncThunk(
  "subscription/deleteFeature",
  async (featureId: string, { dispatch, rejectWithValue }) => {
    try {
      const res: any = await SuperAdminClient.subscriptions.deleteFeature(featureId);
      dispatch(fetchPlatformFeatures());
      return res;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to delete feature");
    }
  }
);

export const subscriptionSlice = createSlice({
  name: "subscription",
  initialState,
  reducers: {
    setSelectedPlan: (state, action) => {
      state.selectedPlan = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubscriptionPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSubscriptionPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.plans = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchSubscriptionPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to load plans";
      })

      .addCase(fetchPlatformFeatures.fulfilled, (state, action) => {
        state.features = Array.isArray(action.payload) ? action.payload : [];
      });
  },
});

export const { setSelectedPlan } = subscriptionSlice.actions;
export default subscriptionSlice.reducer;
