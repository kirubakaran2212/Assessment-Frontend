export interface TenantItem {
  id: string;
  tenant_code: string;
  tenant_name: string;
  company_email: string;
  company_name: string;
  company_phone: string;
  domain: string;
  database_name: string;
  db_strategy: "SHARED" | "DEDICATED";
  provisioning_status: "PENDING" | "PROVISIONING" | "READY" | "FAILED" | "SUSPENDED";
  plan: string;
  billing_cycle: string;
  licenses: number;
  enabled_modules: string[];
  error_message?: string;
  industry: string;
  country: string;
  timezone?: string;
  currency: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TenantStats {
  totalTenants: number;
  activeTenants: number;
  trialTenants: number;
  suspendedTenants: number;
  sharedDbTenants: number;
  dedicatedDbTenants: number;
  totalLicenses: number;
}

export interface TenantState {
  items: TenantItem[];
  selectedTenant: TenantItem | null;
  databaseInfo: any | null;
  stats: TenantStats | null;
  loading: boolean;
  statsLoading: boolean;
  actionLoading: boolean;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  error: string | null;
}
