export interface Role {
  name: string;
  scope: "Global" | "Tenant";
  description: string;
  usersAssigned: string;
  dataAccess: string;
  permissions: string[];
}

export const rolesDummy: Role[] = [
  {
    name: "Super Admin",
    scope: "Global",
    description: "Full System access and control",
    usersAssigned: "3",
    dataAccess: "All",
    permissions: ["Create", "Read", "Update", "+2"],
  },
  {
    name: "Tenant Admin",
    scope: "Tenant",
    description: "Full Control within tenant scope",
    usersAssigned: "237",
    dataAccess: "Tenant",
    permissions: ["Create", "Read", "Update", "+2"],
  },
  {
    name: "HR Manager",
    scope: "Tenant",
    description: "HR Operations Management",
    usersAssigned: "892",
    dataAccess: "Department",
    permissions: ["Create", "Read", "Update", "+1"],
  },
  {
    name: "Recruitment Admin",
    scope: "Global",
    description: "Recruitment module only",
    usersAssigned: "156",
    dataAccess: "Department",
    permissions: ["Create", "Read", "Update"],
  },
  {
    name: "Payroll Admin",
    scope: "Tenant",
    description: "Payroll Processing and Management",
    usersAssigned: "423",
    dataAccess: "Tenant",
    permissions: ["Create", "Read", "Update", "+1"],
  },
  {
    name: "Auditor",
    scope: "Tenant",
    description: "HR Operations Management",
    usersAssigned: "89",
    dataAccess: "Tenant",
    permissions: ["Read", "Export"],
  },
];
