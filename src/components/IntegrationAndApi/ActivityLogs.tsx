import React from "react";
import { RotateCcw } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

interface LogItem {
  timestamp: string;
  method: string;
  endpoint: string;
  organization: string;
  status: number;
  responseTime: string;
  ip: string;
}

const ActivityLogs: React.FC = () => {
  const logs: LogItem[] = [
    {
      timestamp: "2024-11-10 14:32:18",
      method: "GET",
      endpoint: "/api/v1/employees",
      organization: "Acme Corporation",
      status: 200,
      responseTime: "125ms",
      ip: "192.168.1.105",
    },
    {
      timestamp: "2024-11-10 14:31:45",
      method: "POST",
      endpoint: "/api/v1/attendance/checkin",
      organization: "TechStart Inc",
      status: 201,
      responseTime: "156ms",
      ip: "10.0.0.45",
    },
    {
      timestamp: "2024-11-10 14:30:22",
      method: "GET",
      endpoint: "/api/v1/leave.requests",
      organization: "Global Solutions",
      status: 200,
      responseTime: "187ms",
      ip: "203.0.113.45",
    },
    {
      timestamp: "2024-11-10 14:28:15",
      method: "POST",
      endpoint: "/api/v1/employees",
      organization: "Digital Dynamics",
      status: 429,
      responseTime: "45ms",
      ip: "172.16.0.88",
    },
  ];

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET":
        return "bg-blue-100 text-blue-600";
      case "POST":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusColor = (status: number) => {
    if (status < 300) return "text-green-600";
    if (status < 400) return "text-yellow-600";
    return "text-orange-500";
  };

  return (
    <div className="mt-6 w-full">
      <div className="bg-white shadow-sm rounded-xl p-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold" style={{ ...FONTS, color: COLORS.light_gray_text }}>API Activity Logs</h2>
            <p className="text-sm text-gray-400" style={{ ...FONTS.headers_description, color: COLORS.light_gray_text }}>
              Real-Time API Requests Monitoring
            </p>
          </div>

          <button className="flex items-center gap-2 px-3 py-2 shadow-sm rounded-lg bg-white hover:bg-gray-100"
          style={{ ...FONTS.Table_Body }}
          >
            <RotateCcw size={18} />
            <span className="text-sm">Refresh</span>
          </button>
        </div>

        <div className="overflow-x-auto mt-6">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 bg-gray-50">
                <th className="p-4 font-medium"style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Timestamp</th>
                <th className="p-4 font-medium"style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Methods</th>
                <th className="p-4 font-medium"style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Endpoints</th>
                <th className="p-4 font-medium"style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Organization</th>
                <th className="p-4 font-medium"style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Status</th>
                <th className="p-4 font-medium"style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Response Time</th>
                <th className="p-4 font-medium"style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>IP Address</th>
              </tr>
            </thead>

            <tbody>
              {logs.map((log, index) => (
                <tr
                  key={index}
                  className="border-b last:border-none hover:bg-gray-50"
                >
                  <td className="p-4" style={{...FONTS.headers_description, color:COLORS.light_gray_text}}>{log.timestamp}</td>
                  <td className="p-4">
                    <span
                      className={`text-xs px-3 py-1 rounded-lg font-semibold ${getMethodColor(
                        log.method
                      )}`}
                    >
                      {log.method}
                    </span>
                  </td>
                  <td className="p-4 text-gray-600" style={{...FONTS.headers_description, color:COLORS.light_gray_text}}>{log.endpoint}</td>
                  <td className="p-4" style={{...FONTS.headers_description, color:COLORS.light_gray_text}}>{log.organization}</td>
                  <td className={`p-4 font-semibold ${getStatusColor(log.status)}`}>
                    {log.status}
                  </td>
                  <td className="p-4 text-green-600 font-medium" style={{...FONTS.headers_description, color:COLORS.light_gray_text}}>{log.responseTime}</td>
                  <td className="p-4">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogs;
