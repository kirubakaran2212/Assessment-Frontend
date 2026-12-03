import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

import { 
  selectStorageCategories, 
  selectOrganizationStorage 
} from "../SystemMaintance/Redux/storageSlice";

import { COLORS, FONTS } from "../../constant/index";

export default function Storage() {
  const storageCategories = useSelector((state: RootState) =>
    selectStorageCategories(state)
  );

  const organizationStorage = useSelector((state: RootState) =>
    selectOrganizationStorage(state)
  );

  return (
    <div className="w-full">
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Storage Overview Card */}
        <div className="bg-white rounded-lg p-6 shadow-sm w-full">
          <h2
            className="mb-1 text-lg md:text-xl"
            style={{
              ...FONTS.card_headers,
              color: COLORS.primary_black,
            }}
          >
            Storage Overview
          </h2>

          <p
            className="mb-6 text-sm md:text-base"
            style={{
              ...FONTS.headers_description,
              color: "#6b7280",
            }}
          >
            Total storage allocation and usage
          </p>

          <div className="space-y-6">
            {storageCategories.map((category, index) => (
              <div key={category.label}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-1">
                  <span
                    style={{
                      ...FONTS.chart_values,
                      color: "#374151",
                    }}
                  >
                    {category.label}
                  </span>

                  <span
                    style={{
                      ...FONTS.chart_values,
                      color: COLORS.primary_black,
                    }}
                  >
                    {category.used}
                    {category.unit}
                    {index === 0 && ` / ${category.total}${category.unit}`}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${(category.used / category.total) * 100}%`,
                      backgroundColor: COLORS.primary_black,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Storage by Organization Card */}
        <div className="bg-white rounded-lg p-6 shadow-sm w-full">
          <h2
            className="mb-1 text-lg md:text-xl"
            style={{
              ...FONTS.card_headers,
              color: COLORS.primary_black,
            }}
          >
            Storage by Organization
          </h2>

          <p
            className="mb-6 text-sm md:text-base"
            style={{
              ...FONTS.headers_description,
              color: "#6b7280",
            }}
          >
            Top Storage Consumers
          </p>

          <div className="space-y-6">
            {organizationStorage.map((org) => (
              <div key={org.name}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-1">
                  <span
                    style={{
                      ...FONTS.chart_values,
                      color: "#374151",
                    }}
                  >
                    {org.name}
                  </span>

                  <span
                    style={{
                      ...FONTS.chart_values,
                      color: COLORS.primary_black,
                    }}
                  >
                    {org.used} GB ({org.percentage}%)
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${org.percentage}%`,
                      backgroundColor: COLORS.primary_black,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
