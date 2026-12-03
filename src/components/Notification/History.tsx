import React from "react";
import { COLORS, FONTS } from "../../constant";

interface Delivery {
  template: string;
  recipient: string;
  channel: string;
  status: "Delivered" | "Failed";
  sent: string;
  delivered: number;
  opened: number;
  clicked: number;
}

const NotificationDeliveriesUI: React.FC = () => {
  const deliveries: Delivery[] = [
    {
      template: "Payslip Available",
      recipient: "All Employees",
      channel: "Email",
      status: "Delivered",
      sent: "2024-11-10 09:00:00",
      delivered: 2458,
      opened: 2421,
      clicked: 1947,
    },
    {
      template: "Leave Approval",
      recipient: "john.doe@acme.com",
      channel: "Email+SMS",
      status: "Delivered",
      sent: "2024-11-10 14:32:18",
      delivered: 2,
      opened: 2,
      clicked: 1,
    },
    {
      template: "Task Assigned",
      recipient: "sarah.johnson@acme.com",
      channel: "In-App",
      status: "Delivered",
      sent: "2024-11-10 14:15:42",
      delivered: 1,
      opened: 1,
      clicked: 1,
    },
    {
      template: "Attendance Reminder",
      recipient: "Team A",
      channel: "SMS",
      status: "Failed",
      sent: "2024-11-10 10:00:00",
      delivered: 0,
      opened: 0,
      clicked: 0,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-4 sm:mb-6">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">
            0
          </h1>
          <p
            className="text-sm text-gray-500"
            style={{
              ...FONTS.large_card_description1,
              color: COLORS.grey,
            }}
          >
            Recent Notification Deliveries And Their Status
          </p>
        </div>

     
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr
                  className="bg-gray-50 border-b border-gray-200 font-semibold"
                  style={{
                    ...FONTS.button_Text,
                    color: COLORS.grey,
                  }}
                >
                  <th className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-medium text-gray-600 whitespace-nowrap">
                    Template
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-medium text-gray-600 whitespace-nowrap">
                    Recipient
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-medium text-gray-600 whitespace-nowrap">
                    Channel
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-medium text-gray-600 whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-medium text-gray-600 whitespace-nowrap">
                    Sent
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-medium text-gray-600 whitespace-nowrap">
                    Delivered
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-medium text-gray-600 whitespace-nowrap">
                    Opened
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-medium text-gray-600 whitespace-nowrap">
                    Clicked
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {deliveries.map((delivery, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-900 whitespace-nowrap"
                      style={{
                        ...FONTS.headers_description,
                        color: COLORS.grey,
                      }}
                    >
                      {delivery.template}
                    </td>
                    <td
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-600 words min-w-[120px]"
                      style={{
                        ...FONTS.headers_description,
                        color: COLORS.grey,
                      }}
                    >
                      {delivery.recipient}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
                      <span className="inline-block px-2 sm:px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded border border-gray-300 whitespace-nowrap">
                        {delivery.channel}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
                      <span
                        className={`inline-block px-2 sm:px-3 py-1 text-xs font-medium rounded whitespace-nowrap ${
                          delivery.status === "Delivered"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {delivery.status}
                      </span>
                    </td>
                    <td
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-xs sm:text-sm whitespace-nowrap"
                      style={{
                        color: COLORS.grey,
                      }}
                    >
                      {delivery.sent}
                    </td>
                    <td
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-xs sm:text-sm whitespace-nowrap"
                      style={{
                        color: COLORS.grey,
                      }}
                    >
                      {delivery.delivered.toLocaleString()}
                    </td>
                    <td
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-xs sm:text-sm whitespace-nowrap"
                      style={{
                        color: COLORS.grey,
                      }}
                    >
                      {delivery.opened.toLocaleString()}
                    </td>
                    <td
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-xs sm:text-sm whitespace-nowrap"
                      style={{
                        color: COLORS.grey,
                      }}
                    >
                      {delivery.clicked.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationDeliveriesUI;
