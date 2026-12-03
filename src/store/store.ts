import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import tenantReducer from "../features/tenant/tenantSlice";
import dashboardReducer from "../features/dashboard/dashboardSlice";
import subscriptionReducer from "../features/subscriptions/subscriptionSlice";
import moduleReducer from "../features/modules/moduleSlice";
import userReducer from "../features/users/userSlice";
import roleReducer from "../features/roles/roleSlice";
import systemReducer from "../features/system/systemSlice";

import systemLogsReducer from "../components/SystemMaintance/Redux/systemLogsSlice";
import storageReducer from "../components/SystemMaintance/Redux/storageSlice";
import backupReducer from "../components/SystemMaintance/Redux/backupSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    tenant: tenantReducer,
    dashboard: dashboardReducer,
    subscription: subscriptionReducer,
    modules: moduleReducer,
    users: userReducer,
    roles: roleReducer,
    system: systemReducer,
    systemLogs: systemLogsReducer,
    storage: storageReducer,
    backup: backupReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;