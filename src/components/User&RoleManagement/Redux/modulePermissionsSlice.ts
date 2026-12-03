import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { modulePermissionsDummy } from "../PermissionGroup/permissionsDummy";

const initialState = {
  items: modulePermissionsDummy, 
};

const modulePermissionsSlice = createSlice({
  name: "modulePermissions",
  initialState,
  reducers: {
    setModulePermissions(state, action) {
      state.items = action.payload;
    },
    togglePermission(state, action: PayloadAction<{ moduleName: string; key: keyof typeof initialState.items[0]['permissions'] }>) {
      const { moduleName, key } = action.payload;
      const module = state.items.find((m) => m.name === moduleName);
      if (module) {
        module.permissions[key] = !module.permissions[key];
      }
    },
  },
});

export const { setModulePermissions, togglePermission } =
  modulePermissionsSlice.actions;

export const selectModulePermissions = (state: { modulePermissions: { items: any; }; }) =>
  state.modulePermissions.items;

export default modulePermissionsSlice.reducer;
