import { useState } from "react";
import ByAdoptionPage from "./ByAdoptionPage";
import ByUserPage from "./ByUserPage";
import ByActivityPage from "./ByActivityPage";
import { COLORS, FONTS } from "../../constant";

export default function TopModulesTabs() {

  const [active, setActive] = useState("adoption");

  return (
    <div className="w-full rounded-xl bg-white p-6 border border-gray-200">
      {/* Title */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900" style={{ ...FONTS.Table_Header, color: (COLORS as any).primary_gray || '#111827' }}>
          Top Modules By Adoption Rate
        </h2>
        <p className="text-sm text-gray-500" style={{ ...FONTS.headers_description, color: (COLORS as any).primary_gray || '#6B7280' }}>
          Highest adopted modules across all organizations
        </p>
      </div>

      {/* Button Group */}
      <div className="flex items-center gap-3 mt-3">
        <button
          onClick={() => setActive("adoption")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition border
            ${active === "adoption"
              ? "bg-gray-900 text-white border-gray-900"
              : "bg-gray-100 text-gray-600 border-transparent hover:bg-gray-200"
            }`}
          style={{ ...FONTS.button_Text }}
        >
          By Adoption
        </button>

        <button
          onClick={() => setActive("users")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition border
            ${active === "users"
              ? "bg-gray-900 text-white border-gray-900"
              : "bg-gray-100 text-gray-600 border-transparent hover:bg-gray-200"
            }`}
          style={{ ...FONTS.button_Text }}
        >
          By Users
        </button>

        <button
          onClick={() => setActive("activity")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition border
            ${active === "activity"
              ? "bg-gray-900 text-white border-gray-900"
              : "bg-gray-100 text-gray-600 border-transparent hover:bg-gray-200"
            }`}
          style={{ ...FONTS.button_Text }}
        >
          By Activity
        </button>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {active === "adoption" && <ByAdoptionPage />}
        {active === "users" && <ByUserPage />}
        {active === "activity" && <ByActivityPage />}
      </div>
    </div>
  );
}
