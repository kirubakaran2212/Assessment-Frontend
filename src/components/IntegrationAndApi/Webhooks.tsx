import React, { useState } from "react";
import { MoreVertical, Plus } from "lucide-react";
import AddWebhook from "./AddWebhook";
import { COLORS, FONTS } from "../../constant";

const webhooks = [
  {
    title: "Employee Events",
    company: "Acme Corporation",
    status: "Active",
    statusColor: "bg-green-600",
    url: "https://api.acme.com/webhooks/hrms",
    events: ["Employee Created", "Employee Updated", "Employee Deleted"],
    deliveries: "12,847",
    successRate: "99.8%",
    lastTriggered: "5 min ago",
    retryPolicy: "Exponential",
  },
  {
    title: "Attendance Sync",
    company: "TechStart Inc",
    status: "Active",
    statusColor: "bg-green-600",
    url: "https://api.acme.com/webhooks/hrms",
    events: ["Attendance-checkin", "Attendance-checkout"],
    deliveries: "5,892",
    successRate: "98.5%",
    lastTriggered: "12 min ago",
    retryPolicy: "Linear",
  },
  {
    title: "Payroll Integration",
    company: "Global Solutions",
    status: "Failed",
    statusColor: "bg-red-600",
    url: "https://api.acme.com/webhooks/hrms",
    events: ["payroll.processed", "payroll.approved"],
    deliveries: "2,340",
    successRate: "45.5%",
    lastTriggered: "2 min ago",
    retryPolicy: "Exponential",
  },
];

const Webhooks: React.FC = () => {
  const [showAddWebhook, setShowAddWebhook] = useState(false);

  return (
    <div className="mt-5 w-full">

      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-xl font-semibold" style={{ ...FONTS.card_headers, color: COLORS.light_gray_text }}>Webhooks</h1>
          <p className="text-gray-500 text-sm" style={{ ...FONTS.headers_description, color: COLORS.light_gray_text }}>
            Manage Webhook Endpoints And Event Subscriptions
          </p>
        </div>

        <button
          onClick={() => setShowAddWebhook(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-black text-white text-sm shadow-sm hover:opacity-80"
        >
          <Plus className="w-4 h-4" /> Add Webhook
        </button>
      </div>

      
      <div className="flex flex-col gap-4">
        {webhooks.map((webhook, index) => (
          <div
            key={index}
            className="bg-white shadow-sm rounded-xl border border-gray-200 p-6"
          >
            <div className="flex justify-between">
              <div className="flex gap-5">
                <div>
                  <h2 className="text-base font-semibold"  style={{ ...FONTS.report_btn, color: COLORS.light_gray_text }}>{webhook.title}</h2>
                  <p className="text-gray-500 text-sm" style={{ ...FONTS.card_subDescripription }}>{webhook.company}</p>
                </div>
                <div>
                  <h2 className={`text-xs text-white px-3 py-1 rounded-md mt-2 ${webhook.statusColor}`}>
                    {webhook.status}
                  </h2>
                </div>
              </div>

              <button>
                <MoreVertical className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="mt-4">
              <input
                readOnly
                className="border w-[270px] rounded-lg px-3 py-2 text-sm text-gray-700 bg-gray-50"
                value={webhook.url}
              />
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-500" style={{...FONTS.Table_Body}}>Subscribed Events</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {webhook.events.map((e, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-lg border border-gray-300"
                    style={{...FONTS.card_subDescripription, color:COLORS.light_gray_text}}
                  >
                    {e}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-4 text-sm mt-6 border-t pt-4">
              <div>
                <p className="" style={{...FONTS.card_subDescripription}}>Deliveries</p>
                <p className="font-medium mt-1" style={{ ...FONTS.Table_Body, color: COLORS.light_gray_text }}>{webhook.deliveries}</p>
              </div>
              <div>
                <p className="text-gray-500" style={{...FONTS.card_subDescripription}}>Success Rate</p>
                <p className="font-medium mt-1" style={{ ...FONTS.Table_Body, color: COLORS.light_gray_text }}>{webhook.successRate}</p>
              </div>
              <div>
                <p className="text-gray-500" style={{...FONTS.card_subDescripription}}>Last Triggered</p>
                <p className="font-medium mt-1" style={{ ...FONTS.Table_Body, color: COLORS.light_gray_text }}>{webhook.lastTriggered}</p>
              </div>
              <div>
                <p className="text-gray-500" style={{...FONTS.card_subDescripription}}>Retry Policy</p>
                <p className="font-medium mt-1" style={{ ...FONTS.Table_Body, color: COLORS.light_gray_text }}>{webhook.retryPolicy}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAddWebhook && (
        <AddWebhook onClose={() => setShowAddWebhook(false)} />
      )}
    </div>
  );
};

export default Webhooks;
