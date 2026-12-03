import { createSlice } from "@reduxjs/toolkit";
import { storageCategoriesData, organizationStorageData, type StorageCategory, type OrganizationStorage } from "../Dummydata/storageData";

interface StorageState {
  storageCategories: StorageCategory[];
  organizationStorage: OrganizationStorage[];
}

const initialState: StorageState = {
  storageCategories: storageCategoriesData,
  organizationStorage: organizationStorageData,
};

const storageSlice = createSlice({
  name: "storage",
  initialState,
  reducers: {
  },
});

export const selectStorageCategories = (state: { storage: StorageState }) => state.storage.storageCategories;
export const selectOrganizationStorage = (state: { storage: StorageState }) => state.storage.organizationStorage;

export default storageSlice.reducer;
