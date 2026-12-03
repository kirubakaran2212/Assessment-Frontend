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

const users: User[] = [];

export default users;
