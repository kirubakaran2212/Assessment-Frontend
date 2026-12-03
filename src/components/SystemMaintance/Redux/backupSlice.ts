import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  backupSettingsData,
  type BackupSettings,
} from "./../Dummydata/backupData";

interface BackupState {
  settings: BackupSettings;
}

const initialState: BackupState = {
  settings: backupSettingsData,
};

const backupSlice = createSlice({
  name: "backup",
  initialState,
  reducers: {
    // Update full object
    updateSettings: (state, action: PayloadAction<BackupSettings>) => {
      state.settings = action.payload;
    },

    // NEW → Update a single field dynamically
    updateField: (
      state,
      action: PayloadAction<{ key: keyof BackupSettings; value: any }>
    ) => {
      (state.settings as any)[action.payload.key] = action.payload.value;
    },

    toggleAutomatedBackup: (state) => {
      state.settings.automatedBackup = !state.settings.automatedBackup;
    },

    toggleBackupVerification: (state) => {
      state.settings.backupVerification = !state.settings.backupVerification;
    },

    toggleEmailNotifications: (state) => {
      state.settings.emailNotifications = !state.settings.emailNotifications;
    },
  },
});

export const {
  updateSettings,
  updateField,            // <-- Exported new reducer
  toggleAutomatedBackup,
  toggleBackupVerification,
  toggleEmailNotifications,
} = backupSlice.actions;

export const selectBackupSettings = (state: { backup: BackupState }) =>
  state.backup.settings;

export default backupSlice.reducer;
