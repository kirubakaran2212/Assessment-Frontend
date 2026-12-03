import { useState } from "react";
import { Copy, RefreshCw } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

const apiConfigs = [
  {
    id: 1,
    name: "Acme Corporation",
    plan: "Enterprise Plan",
    planBadge: "API Enabled",
    apiKey: "ak_live_8h3jx91z1m9n1q7b",
    baseUrl: "https://api.acme.com/v1",
    rateLimit: "100+ Available",
    documentation: "View Docs",
    isActive: true
  },
  {
    id: 2,
    name: "TechStart",
    plan: "Professional Plan",
    planBadge: "API Active",
    apiKey: "ak_live_8h3jx91z1m9n1q7b",
    baseUrl: "https://api.techstart.io/v1",
    rateLimit: "5,000/hour",
    documentation: "View Docs",
    isActive: true
  },
  {
    id: 3,
    name: "Global Solutions",
    plan: "Enterprise Plan",
    planBadge: "API Enabled",
    apiKey: "ak_live_8h3jx91z1m9n1q7b",
    baseUrl: "https://api.globalsolutions.com/v1",
    rateLimit: "50,000/hour",
    documentation: "View Docs",
    isActive: true
  },
  {
    id: 4,
    name: "Digital Dynamics",
    plan: "Starter Plan",
    planBadge: "API Enabled",
    apiKey: "ak_live_8h3jx91z1m9n1q7b",
    baseUrl: "https://api.digitaldynamics.io/v1",
    rateLimit: "1,000/hour",
    documentation: "View Docs",
    isActive: false
  },
  {
    id: 5,
    name: "Innovation Labs",
    plan: "Professional Plan",
    planBadge: "API Active",
    apiKey: "ak_live_8h3jx91z1m9n1q7b",
    baseUrl: "https://api.innovationlabs.com/v1",
    rateLimit: "5,000/hour",
    documentation: "View Docs",
    isActive: true
  }
];

function APIConfigurationPage() {
  const [copiedKey, setCopiedKey] = useState<number | null>(null);

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="w-full bg-white shadow-[0_0_12px_0_rgba(0,0,0,0.07)] ml-2 mr-2 rounded-md min-h-screen p-6">
      
      {/* Header */}
      <div className="mb-6">
        <h1
          style={{ ...FONTS.card_headers, color: COLORS.gray }}
          className="text-xl md:text-2xl font-semibold mb-1"
        >
          API Configuration
        </h1>
        <p className="text-xs md:text-sm text-gray-500">
          Manage API Access And Credentials
        </p>
      </div>

      {/* API Cards */}
      <div className="space-y-4">
        {apiConfigs.map((config) => {
          const isCopied = copiedKey === config.id;

          return (
            <div
              key={config.id}
              className="bg-white rounded-lg shadow-[0_0_12px_0_rgba(0,0,0,0.07)] p-4 md:p-5"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-1">
                <div className="flex gap-2">
                  <h3
                    className="text-base md:text-lg font-semibold"
                    style={{ color: COLORS.gray }}
                  >
                    {config.name}
                  </h3>
                  <span
                    className="px-3 py-2 text-xs font-medium rounded-lg text-white"
                    style={{ background: COLORS.green }}
                  >
                    {config.planBadge}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                      config.isActive ? "bg-gray-600" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        config.isActive ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <p className="text-xs md:text-sm mb-1" style={{ color: COLORS.gray }}>
                {config.plan}
              </p>

              {/* API Key */}
              <div className="mb-4">
                <label
                  className="mb-2 block"
                  style={{ ...FONTS.Table_Body, color: COLORS.gray }}
                >
                  API Key
                </label>

                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-50 rounded-md px-3 py-2.5 text-sm font-mono text-gray-700">
                    {config.apiKey}
                  </div>

                  <button
                    onClick={() => copyToClipboard(config.apiKey, config.id)}
                    className="p-2.5 rounded-md bg-[#4C4C4C0D] transition-colors"
                    title="Copy"
                  >
                    <Copy size={18} className={isCopied ? "text-green-600" : "text-gray-600"} />
                  </button>

                  <button
                    className="p-2.5 rounded-md bg-[#4C4C4C0D] transition-colors"
                    title="Refresh"
                  >
                    <RefreshCw size={18} className="text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                <div>
                  <p className="mb-1"style={{ ...FONTS.card_subDescripription, color: COLORS.gray }}>Rate Limit</p>
                  <p style={{ ...FONTS.Table_Body_2, color: COLORS.gray }}>
                    {config.rateLimit}
                  </p>
                </div>

                <div>
                  <p className="mb-1"style={{ ...FONTS.card_subDescripription, color: COLORS.gray }}>Endpoints</p>
                  <p style={{ ...FONTS.Table_Body_2, color: COLORS.gray }}>
                    {config.rateLimit}
                  </p>
                </div>

                <div>
                  <p className="mb-1"style={{ ...FONTS.card_subDescripription, color: COLORS.gray }}>Documentation</p>
                  <button style={{ ...FONTS.Table_Body_2, color: COLORS.gray }}>
                    {config.documentation}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}

export default APIConfigurationPage;
