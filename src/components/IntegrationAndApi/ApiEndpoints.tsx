import React from "react";
import { COLORS, FONTS } from "../../constant";

interface EndpointItem {
  method: "GET" | "POST" | "PUT" | "DELETE";
  endpoint: string;
  description: string;
  requests: string;
  avgTime: string;
  rateLimit: string;
}

const apiEndpoints: EndpointItem[] = [
  {
    method: "GET",
    endpoint: "/api/v1/employees",
    description: "List all employees",
    requests: "45,892",
    avgTime: "125ms",
    rateLimit: "100/min",
  },
  {
    method: "POST",
    endpoint: "/api/v1/employees",
    description: "Create new employee",
    requests: "892",
    avgTime: "245ms",
    rateLimit: "50/min",
  },
  {
    method: "GET",
    endpoint: "/api/v1/attendance",
    description: "Get attendance records",
    requests: "23,450",
    avgTime: "98ms",
    rateLimit: "100/min",
  },
  {
    method: "POST",
    endpoint: "/api/v1/attendance/checkin",
    description: "Mark employee check-in",
    requests: "12,847",
    avgTime: "156ms",
    rateLimit: "200/min",
  },
  {
    method: "GET",
    endpoint: "/api/v1/leave/requests",
    description: "Get leave requests",
    requests: "8,945",
    avgTime: "187ms",
    rateLimit: "100/min",
  },
  {
    method: "POST",
    endpoint: "/api/v1/leave/apply",
    description: "Submit leave application",
    requests: "2,340",
    avgTime: "298ms",
    rateLimit: "50/min",
  },
  {
    method: "GET",
    endpoint: "/api/v1/payroll",
    description: "Get payroll data",
    requests: "5,623",
    avgTime: "456ms",
    rateLimit: "50/min",
  },
  {
    method: "POST",
    endpoint: "/api/v1/webhooks",
    description: "Create webhook subscription",
    requests: "145",
    avgTime: "234ms",
    rateLimit: "20/min",
  },
];

export default function ApiEndpoints() {
  return (
    <div className="mt-6 w-full shadow-sm rounded-md p-3">

      <h2 className="text-xl font-semibold mb-1" style={{ ...FONTS.card_headers, color: COLORS.light_gray_text }}>API Endpoints</h2>
      <p className="text-sm text-gray-500 mb-6" style={{ ...FONTS.headers_description, color: COLORS.light_gray_text }}>
        Available REST API Endpoints And Their Usage Statistics
      </p>

      <div className="bg-white shadow-sm rounded-xl p-3 w-full">
        <table className="w-full table-auto text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="pb-4 font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Methods</th>
              <th className="pb-4 font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Endpoints</th>
              <th className="pb-4 font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Description</th>
              <th className="pb-4 font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Requests (24h)</th>
              <th className="pb-4 font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Avg Time</th>
              <th className="pb-4 font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Rate Limit</th>
            </tr>
          </thead>

          <tbody>
            {apiEndpoints.map((item, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 transition">
                <td className="py-4">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-md ${item.method === "GET"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-green-100 text-green-600"
                      }`}
                  >
                    {item.method}
                  </span>
                </td>

                <td className="py-4 text-gray-800">{item.endpoint}</td>
                <td className="py-4 text-gray-600">{item.description}</td>
                <td className="py-4 font-medium">{item.requests}</td>

                <td
                  className={`py-4 font-medium ${parseInt(item.avgTime) > 200
                      ? "text-orange-500"
                      : "text-green-600"
                    }`}
                >
                  {item.avgTime}
                </td>

                <td className="py-4 text-gray-700">{item.rateLimit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
