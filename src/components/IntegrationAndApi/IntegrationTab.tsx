import React from "react";
import { Settings, ExternalLink } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

interface IntegrationItem {
  title: string;
  category: string;
  description: string;
  organizations: number;
  status: "Completed" | "Disabled";
  buttonEnabled: boolean;
}

const integrations: IntegrationItem[] = [
  {
    title: "Full Backup",
    category: "Communication",
    description: "Send notifications and alerts to slack channels",
    organizations: 142,
    status: "Completed",
    buttonEnabled: false,
  },
  {
    title: "Microsoft Teams",
    category: "Communication",
    description: "Integrate with Microsoft teams for collaboration",
    organizations: 89,
    status: "Completed",
    buttonEnabled: false,
  },
  {
    title: "Google Workspace",
    category: "Productivity",
    description: "Sync with Google Calendar, Drive and Gmail",
    organizations: 215,
    status: "Completed",
    buttonEnabled: false,
  },
  {
    title: "Salesforce",
    category: "CRM",
    description: "Sync employee and customer data with Salesforce",
    organizations: 89,
    status: "Completed",
    buttonEnabled: true,
  },
  {
    title: "QuickBooks",
    category: "Accounting",
    description: "Export payroll data to QuickBooks",
    organizations: 67,
    status: "Completed",
    buttonEnabled: false,
  },
  {
    title: "DocuSign",
    category: "Document",
    description: "Digital signature for HR documents",
    organizations: 124,
    status: "Completed",
    buttonEnabled: false,
  },
  {
    title: "Zoom",
    category: "Communication",
    description: "Schedule and manage virtual meetings",
    organizations: 198,
    status: "Completed",
    buttonEnabled: false,
  },
];

const Integration: React.FC = () => {
  return (
    <div className="mt-6 shadow-sm p-3 rounded-md">
      <h2 className="text-lg font-semibold mb-1" style={{ ...FONTS.card_headers, color: COLORS.light_gray_text }}>Integrations</h2>
      <p className="text-sm text-gray-500 mb-6" style={{ ...FONTS.headers_description, color: COLORS.light_gray_text }}>
        Connect third-party services and applications
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {integrations.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-all"
          >
            <div className="">
              <div>
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold text-[17px]" style={{ ...FONTS.Table_Body }}>{item.title}</h3>
                  </div>
                  <div className="text-xs bg-green-500 text-white px-3 py-[3px] rounded-md h-fit">
                    {item.status}
                  </div>
                </div>

                <span className="px-3 py-[3px] rounded-md bg-gray-200 text-xs mt-2 inline-block">
                  {item.category}
                </span>

                <p className="text-sm text-gray-500 mt-2">
                  {item.description}
                </p>

                <p className="text-sm mt-3 flex justify-between border-t border-[#4C4C4C]">
                  <span className="text-gray-400" style={{...FONTS.chart_legend}}>Active Organizations</span>
                  <span className="ml-2 font-semibold">{item.organizations}</span>
                </p>
              </div>

            </div>

            
            <div className="flex justify-between items-center mt-6 gap-4">
              {item.buttonEnabled ? (
                <button className="w-full bg-black text-white py-2 rounded-lg text-sm flex items-center justify-center gap-2">
                  <span className="text-lg font-bold">+</span> Enable Integration
                </button>
              ) : (
                <>
                  <button className="flex gap-2 items-center bg-gray-100 border rounded-lg px-4 py-2 text-sm hover:bg-gray-200"
                  style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>
                    <Settings className="w-4 h-4" /> Configure
                  </button>
                  <button className="flex gap-2 items-center bg-gray-100 border rounded-lg px-4 py-2 text-sm hover:bg-gray-200 whitespace-nowrap"
                  style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}
                  >
                    <ExternalLink className="w-4 h-4" /> View Documentation
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Integration;
