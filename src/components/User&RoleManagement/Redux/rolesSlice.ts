import { createSlice } from "@reduxjs/toolkit";
import { rolesDummy } from "../RoleManagement/rolesDummy";

const rolesSlice = createSlice({
  name: "roles",
  initialState: {
    items: rolesDummy, 
  },
  reducers: {
    addRole: (state, action) => {
      state.items.push(action.payload);
    },
  },
});

export const { addRole } = rolesSlice.actions;
export default rolesSlice.reducer;

export const selectRoles = (state: { roles: { items: any; }; }) => state.roles.items;
