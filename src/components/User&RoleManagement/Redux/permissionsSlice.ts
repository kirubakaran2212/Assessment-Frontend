import { createSlice } from "@reduxjs/toolkit";
import { permissionGroupsDummy } from "../PermissionGroup/permissionsDummy";

const initialState = {
  items: permissionGroupsDummy, 
};

const permissionGroupsSlice = createSlice({
  name: "permissionGroups",
  initialState,
  reducers: {
    setPermissionGroups(state, action) {
      state.items = action.payload;
    },
    addPermissionGroup(state, action) {
      state.items.push(action.payload);
    },
    removePermissionGroup(state, action) {
      state.items = state.items.filter((_g, i) => i !== action.payload);
    },
  },
});

export const { setPermissionGroups, addPermissionGroup, removePermissionGroup } =
  permissionGroupsSlice.actions;

export const selectPermissionGroups = (state: { permissionGroups: { items: any; }; }) => state.permissionGroups.items;

export default permissionGroupsSlice.reducer;
