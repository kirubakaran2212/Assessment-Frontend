// Types
export interface StorageCategory {
  label: string;
  used: number;
  total: number;
  unit: string;
}

export interface OrganizationStorage {
  name: string;
  used: number;
  percentage: number;
}

// Dummy data
export const storageCategoriesData: StorageCategory[] = [
  { label: "Total Storage", used: 225, total: 500, unit: "GB" },
  { label: "Database", used: 125.4, total: 500, unit: "GB" },
  { label: "Files & Documents", used: 78.6, total: 500, unit: "GB" },
  { label: "Backups", used: 21, total: 500, unit: "GB" },
];

export const organizationStorageData: OrganizationStorage[] = [
  { name: "Acme Corporation", used: 45.2, percentage: 20.1 },
  { name: "Global Solutions", used: 38.7, percentage: 17.2 },
  { name: "TechStart Inc", used: 12.8, percentage: 5.7 },
  { name: "Innovation Labs", used: 24.6, percentage: 10.9 },
  { name: "Others", used: 103.7, percentage: 46.1 },
];
