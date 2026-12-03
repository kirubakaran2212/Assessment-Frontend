import { COLORS, FONTS } from "../../constant";
import edit from "../../assets/featurenconfig/edit.png";

type Organization = {
  id: number;
  name: string;
  plan: string;
  employees: { used: number; total: number };
  maxEmployees: string | number;
  modules: { enabled: number; total: number };
  apiRateLimit: string;
};

const organizations: Organization[] = [
  {
    id: 1,
    name: "Acme Corporation",
    plan: "Enterprise Plan",
    employees: { used: 1250, total: 1500 },

    maxEmployees: "Unlimited",
    modules: { enabled: 38, total: 38 },
    apiRateLimit: "50,000/hour",
  },
  {
    id: 2,
    name: "Global Corporation",
    plan: "Enterprise Plan",
    employees: { used: 1250, total: 1500 },

    maxEmployees: "Unlimited",
    modules: { enabled: 38, total: 38 },
    apiRateLimit: "50,000/hour",
  },
  {
    id: 3,
    name: "TechStart Inc",
    plan: "Professional Plan",
    employees: { used: 12, total: 1500 },
    maxEmployees: "Unlimited",
    modules: { enabled: 38, total: 38 },
    apiRateLimit: "50,000/hour",
  },
];

function ResourceLimits() {
  return (
    <div className="p-2 w-full flex justify-center">
      {/* Wrapper to avoid grid stretching too wide */}
      <div className="w-full max-w-6xl">
        {/* Auto-fit grid for perfect responsive behavior */}
        <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(360px,1fr))]">
          {organizations.map((org) => {
            const employeesUsedPercentRaw =
              org.employees.total === 0
                ? 0
                : (org.employees.used / org.employees.total) * 100;

            const employeesUsedPercent = Math.min(employeesUsedPercentRaw, 100);

            return (
              <div
                key={org.id}
                className="bg-white rounded-xl p-6 shadow-sm  w-full"
              >
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <h2
                      style={{
                        ...FONTS.Table_Body_2,
                        color: COLORS.gray,
                      }}
                    >
                      {org.name}
                    </h2>
                    <p
                      style={{ ...FONTS.small_text, color: COLORS.gray }}
                      className="mt-1"
                    >
                      {org.plan}
                    </p>
                  </div>

                  <button className="flex items-center gap-2 border border-[#4C4C4C1A] px-3 py-2 rounded-lg text-sm">
                    <img src={edit} alt="edit" className="h-5 w-5" />
                    Edit
                  </button>
                </div>

                {/* Employees */}
                <div className="mt-5">
                  <div className="flex justify-between items-center">
                    <span style={{...FONTS.small_text,color:COLORS.gray}} className="text-gray-700">
                      Employees
                    </span>
                    <span style={{...FONTS.small_text,color:COLORS.gray}} className="text-gray-700">
                      Unlimited
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <p className="text-xs text-gray-500 mt-1">
                      Current: {org.employees.used}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {org.employees.used}%Used
                    </p>
                  </div>

                  <div className="w-full bg-gray-200 h-2 rounded mt-2">
                    <div
                      className="h-2 rounded bg-gray-700"
                      style={{ width: `${employeesUsedPercent}%` }}
                    ></div>
                  </div>
                </div>

                {/* Maximum Employees */}
                <div className="mt-4">
                  <div className="flex justify-between items-center">
                    <span style={{...FONTS.small_text,color:COLORS.gray}} className="text-gray-700">
                      Maximum Employees
                    </span>
                    <span className="text-gray-700" style={{...FONTS.small_text,color:COLORS.gray}}>
                      Unlimited
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <p className="text-xs text-gray-500 mt-1">
                      Current: 45.2 GB
                    </p>

                    <p className="text-xs text-gray-500 mt-1">0% Used</p>
                  </div>

                  <div className="w-full bg-gray-200 h-2 rounded mt-2"></div>
                </div>

                {/* Modules */}
                <div className="mt-4">
                  <div className="flex justify-between items-center">
                    <span style={{...FONTS.small_text,color:COLORS.gray}}  className="text-gray-700">
                      Module Access
                    </span>
                    <span style={{...FONTS.small_text,color:COLORS.gray}}>
                      {org.modules.total} Modules
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <p style={{color:COLORS.text_gray}} className="text-xs text-gray-500 mt-1">
                      Available: {org.modules.enabled}
                    </p>

                    <p style={{color:COLORS.gray}} className="text-xs mt-1">
                      {employeesUsedPercent.toFixed(0)}% Enabled
                    </p>
                  </div>
                  <div className="w-full bg-gray-200 h-2 rounded mt-2">
                    <div
                      className="h-2 rounded bg-gray-800"
                      style={{ width: `${employeesUsedPercent}%` }}
                    ></div>
                  </div>
                </div>

                {/* API Rate Limit */}
                <div className="mt-4">
                  <div className="flex justify-between items-center">
                    <p style={{...FONTS.small_text,color:COLORS.gray}} >
                      API Rate Limit
                    </p>

                    <div
                      className="mt-2  px-3 py-1.5 w-25 h-8 inline-block rounded-lg text-gray-700 text-sm "
                      style={{ background: COLORS.white }}
                    >
                      {org.apiRateLimit}
                    </div>
                  </div>

                  <p style={{...FONTS.small_text,color:COLORS.gray}}  className="text-xs mt-1">
                    Based on {org.plan}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ResourceLimits;
