import { createSlice,type  PayloadAction } from "@reduxjs/toolkit";
import { type Log, systemLogsData } from "../Dummydata/systemLogsData";

interface SystemLogsState {
  logs: Log[];
}

const initialState: SystemLogsState = {
  logs: systemLogsData, 
};

const systemLogsSlice = createSlice({
  name: "systemLogs",
  initialState,
  reducers: {
    addLog: (state, action: PayloadAction<Log>) => {
      state.logs.unshift(action.payload); 
    },
    clearLogs: (state) => {
      state.logs = [];
    },
  },
});

export const { addLog, clearLogs } = systemLogsSlice.actions;
export default systemLogsSlice.reducer;
