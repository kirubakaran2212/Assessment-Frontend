import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface User {
  name: string;
  email: string;
  initials: string;
  tenant: string;
  tenantCode: string;
  role: string;
  department: string;
  status: string;
  lastLogin: string;
}

interface UsersState {
  items: User[];
}

const initialState: UsersState = {
  items: [],
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.items = action.payload;
    },
    addUser: (state, action: PayloadAction<User>) => {
      state.items.unshift(action.payload);
    },
  },
});

export const { setUsers, addUser } = usersSlice.actions;
export default usersSlice.reducer;

export const selectUsers = (state: any) => state.users.items;
