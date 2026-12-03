import React from "react";
import settings from "../../assets/featurenconfig/settings.svg";
import repeat from "../../assets/featurenconfig/repeat-circle.svg";
import charge from "../../assets/featurenconfig/charge.svg";
import filter from "../../assets/featurenconfig/filter.svg";
import { COLORS, FONTS } from "../../constant";
import { Search } from "lucide-react";

type Organization = {
  id: number;
  name: string;
  description:string;
  plan: string;
  employees: { used: number; total: number };
  storage: { used: number; total: number };
  apiAccess: boolean;
  branding: "Default" | "Custom";
};

const organizations: Organization[] = [
  {
    id: 1,
    name: "Acme Corporation",
    description: " 1000 employees•35 modules enabled",
    plan: "Enterprise",
    employees: { used: 1250, total: 1500 },
    storage: { used: 46200, total: 70000 },
    apiAccess: true,
    branding: "Custom",
  },
  {
    id: 2,
    name: "TechStart Inc",
    description: " 1000 employees•35 modules enabled",
    plan: "Professional",
    employees: { used: 85, total: 200 },
    storage: { used: 12640, total: 25000 },
    apiAccess: true,
    branding: "Default",
  },
  {
    id: 3,
    name: "Global Solution",
    description: " 1000 employees•35 modules enabled",
    plan: "Enterprise",
    employees: { used: 520, total: 620 },
    storage: { used: 78400, total: 100000 },
    apiAccess: true,
    branding: "Custom",
  },
  {
    id: 4,
    name: "Digital Dynamics",
    description: " 1000 employees•35 modules enabled",
    plan: "Starter",
    employees: { used: 35, total: 50 },
    storage: { used: 3260, total: 10000 },
    apiAccess: false,
    branding: "Default",
  },
  {
    id: 5,
    name: "Innovation Labs",
    description: " 1000 employees •35 modules enabled",
    plan: "Professional",
    employees: { used: 142, total: 200 },
    storage: { used: 24480, total: 50000 },
    apiAccess: true,
    branding: "Default",
  },
];

interface SearchFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const OrganizationConfigurations: React.FC<SearchFiltersProps> = ({
  searchTerm,
  setSearchTerm,
}) => {
  return (
    <div className="p-6 space-y-6 bg-white shadow-[0_0_12px_0_rgba(0,0,0,0.07)] ml-2 mr-2 rounded-md ">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold" style={{...FONTS.card_headers,color:COLORS.gray}}>
            Organization Configurations
          </h1>
          <p className="text-gray-600">
            Manage Feature Access for Each Organization
          </p>
        </div>

        {/* Search + Filter (Top Right) */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-2.5 text-gray-500"
            />
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-56 bg-[#69696A0D] pl-10 pr-3 py-2 border border-gray-300 rounded-md outline-none"
            />
          </div>
          <div className="relative w-24">
            {/* Icon inside */}
            <img
              src={filter}
              alt="filter"
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />

            {/* Select Box */}
            <select
              style={{ ...FONTS.small_text, color: COLORS.gray }}
              className="w-full bg-[#69696A0D] pl-9 pr-5 py-3 rounded-md  appearance-none focus:outline-none"
            >
              <option>Filters</option>
              <option>Approved</option>
              <option>In Progress</option>
              <option>Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Organization Cards */}
      {organizations.map((org) => {
        const employeePercent =
          (org.employees.used / org.employees.total) * 100;
        const storagePercent = (org.storage.used / org.storage.total) * 100;

        return (
          <div
            key={org.id}
            className="p-5 bg-white rounded-lg shadow-[0_0_15px_0_rgba(0,0,0,0.08)] space-y-5"
          >
            {/* Title Row */}
            <div className="flex justify-between items-center">
             <div>
                 <div className="flex items-center gap-3">
                <h2  style={{
                    ...FONTS.Table_Body_2,
                    color: COLORS.heading_text,
                  }}>{org.name}</h2>
                <span
                  className="px-2 py-1 border border-[#4C4C4C66] rounded"
                  style={{
                    background: COLORS.white,
                    ...FONTS.small_text,
                    color: COLORS.gray,
                  }}
                >
                  {org.plan}
                </span>
              </div>
              <div className="mt-2">
                 <h2  style={{
                    ...FONTS.small_text,
                    color: COLORS.gray,
                  }}>{org.description}</h2>
              </div>
             </div>

              <button className="px-4 py-2 rounded-lg border border-[#4C4C4C1A] flex items-center gap-2">
                <img src={settings} alt="settings" />
                Configure
              </button>
            </div>

            {/* Grid Section */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Employees */}
              <div>
                <div className="flex justify-between">
                  <p className="text-sm text-gray-500">Employees</p>
                  <p
                    className="font-semibold"
                    style={{
                      ...FONTS.small_text,
                      color: COLORS.gray,
                    }}
                  >
                    {org.employees.used}/{org.employees.total}
                  </p>
                </div>
                <div className="mt-2 w-full bg-gray-200 h-2 rounded">
                  <div
                    className="bg-gray-800 h-2 rounded"
                    style={{
                      width: `${employeePercent}%`,
                      background: COLORS.gray,
                    }}
                  ></div>
                </div>
              </div>

              {/* API Access */}
              <div className="flex justify-between">
                <div className="flex gap-2">
                  <img src={repeat} alt="" />
                  <p style={{ ...FONTS.small_text, color: COLORS.gray }}>
                    API Access
                  </p>
                </div>

                <span
                  style={{
                    background: COLORS.bg_lightgreen,
                    ...FONTS.small_text,
                    color: COLORS.green,
                  }}
                  className={`mt-2 px-3 py-2 rounded-lg w-fit ${
                    org.apiAccess ? "bg-green-100" : "bg-gray-300"
                  }`}
                >
                  {org.apiAccess ? "Enabled" : "Disabled"}
                </span>
              </div>

              {/* Storage */}
              <div>
                <div className="flex justify-between">
                  <p className="text-sm text-gray-500">Storage</p>
                  <p
                    className="font-semibold"
                    style={{
                      ...FONTS.small_text,
                      color: COLORS.gray,
                    }}
                  >
                    {org.storage.used.toLocaleString()} /{" "}
                    {org.storage.total.toLocaleString()}
                  </p>
                </div>
                <div className="mt-2 w-full bg-gray-200 h-2 rounded">
                  <div
                    className="bg-gray-800 h-2 rounded"
                    style={{
                      width: `${storagePercent}%`,
                      background: COLORS.gray,
                    }}
                  ></div>
                </div>
              </div>

              {/* Branding */}
              <div className="flex justify-between">
                <div className="flex gap-2">
                  <img src={charge} alt="" />
                  <p className="text-sm text-gray-500 mt-3">Branding</p>
                </div>

                <span  style={{
                      ...FONTS.small_text,
                    }}           
                  className={`mt-2 px-3 py-2 rounded-lg w-fit ${
                    org.branding === "Custom"
                      ? "bg-[#8150C51A] text-[#8150C5] border-transparent"
                      : "bg-[#F9F9F9] border-gray-300 text-[#4C4C4C]"
                  }`}
                >
                  {org.branding}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OrganizationConfigurations;
