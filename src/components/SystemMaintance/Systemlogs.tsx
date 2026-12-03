import React, { useState } from "react";
import { useSelector } from "react-redux";
import {
  Activity,
  CheckCircle2,
  Database,
  Download,
  HardDrive,
  Pause,
  RefreshCcw,
  Server,
} from "lucide-react";

import Storage from "../SystemMaintance/Storage";
import Configuration from "../SystemMaintance/Configuration";
import type { RootState } from "../../store/store";
import { COLORS, FONTS } from "../../constant/index";

export default function SystemDashboard() {
  const [activeTab, setActiveTab] = useState<string>("Backups");
  const systemLogs = useSelector((state: RootState) => state.systemLogs.logs);

  const tabs = [
    "Backups",
    "Background Jobs",
    "System Health",
    "Maintenance Windows",
    "Storage",
    "System Logs",
    "Configuration",
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 md:p-8 font-sans">

      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 style={{ ...FONTS.headers, color: COLORS.header_red }}>System Maintenance</h1>
          <p
            style={{ ...FONTS.headers_description }}
            className="mt-1 text-gray-600 text-sm sm:text-base"
          >
            Monitor system health, manage backups, and schedule maintenance
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <button
  style={{ ...FONTS.button_Text }}
  className="
    cursor-pointer flex items-center justify-center gap-2 
    px-4 py-2 
    bg-white text-black
    border border-gray-200 rounded-lg shadow-sm 
    text-sm transition-colors
    hover:bg-black hover:text-white
  "
>
  <Pause className="w-4 h-4" />
  Maintenance Mode
</button>


        <button
  style={{ ...FONTS.button_Text }}
  className="
    cursor-pointer flex items-center justify-center gap-2 
    px-4 py-2 
    bg-white text-black
    rounded-lg shadow-sm text-sm transition-colors
    border border-gray-200
    hover:bg-black hover:text-white
  "
>
  <Database className="w-4 h-4" />
  Trigger Backup
</button>

        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="System Status"
          icon={<CheckCircle2 className="w-6 h-6 text-white" />}
          iconBg="bg-purple-500"
          titleStyle={FONTS.card_headers}
          content={
            <div className="flex items-end justify-between mt-2">
              <span style={{ ...FONTS.card_Numbers, color: "green" }}>Healthy</span>
              <span style={FONTS.card_subDescripription} className="text-gray-500">
                Uptime: 99.98%
              </span>
            </div>
          }
        />

        <StatsCard
          title="CPU Usage"
          icon={<Activity className="w-6 h-6 text-white" />}
          iconBg="bg-blue-500"
          titleStyle={FONTS.card_headers}
          content={
            <div className="space-y-3 mt-2">
              <span style={{ ...FONTS.card_Numbers }}>32%</span>
              <Progress value={32} />
            </div>
          }
        />

        <StatsCard
          title="Memory Usage"
          icon={<Server className="w-6 h-6 text-white" />}
          iconBg="bg-orange-500"
          titleStyle={FONTS.card_headers}
          content={
            <div className="space-y-3 mt-2">
              <span style={{ ...FONTS.card_Numbers }}>68%</span>
              <Progress value={68} />
            </div>
          }
        />

        <StatsCard
          title="Storage Used"
          icon={<HardDrive className="w-6 h-6 text-white" />}
          iconBg="bg-green-500"
          titleStyle={FONTS.card_headers}
          content={
            <div className="flex items-end justify-between mt-2">
              <span style={{ ...FONTS.card_Numbers }}>45%</span>
              <span style={FONTS.card_subDescripription} className="text-gray-500">
                225GB / 500GB
              </span>
            </div>
          }
        />
      </div>

      <div className="mb-6 overflow-x-auto pb-2">
        <div className="flex gap-2 min-w-max">
          {tabs.map((tab) => (
         <button
  key={tab}
  style={{ ...FONTS.Table_Body }}
  className={`rounded-lg px-5 h-7 text-sm font-normal transition-colors cursor-pointer whitespace-nowrap ${
    activeTab === tab
      ? "bg-gray-900 text-white shadow-sm"
      : "bg-gray-100/80 text-gray-600 hover:bg-gray-200"
  }`}
  onClick={() => setActiveTab(tab)}
>
  {tab}
</button>

          ))}
        </div>
      </div>

      {activeTab === "Storage" ? (
        <Storage />
      ) : activeTab === "System Logs" ? (
        <SystemLogs logs={systemLogs} />
      ) : activeTab === "Configuration" ? (
        <Configuration />
      ) : (
        <div className="border-none shadow-sm rounded-xl bg-white p-6 text-center text-gray-500">
          <p style={FONTS.card_subDescripription}>
            Content for the "{activeTab}" tab goes here.
          </p>
        </div>
      )}
    </div>
  );
}


function StatsCard({
  title,
  icon,
  iconBg,
  content,
  titleStyle,
}: {
  title: string;
  icon: React.ReactNode;
  iconBg: string;
  content: React.ReactNode;
  titleStyle?: React.CSSProperties;
}) {
  return (
    <div className="border-none shadow-sm rounded-xl bg-white overflow-hidden">
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className={`${iconBg} p-2.5 rounded-lg shrink-0`}>{icon}</div>
          <h3 style={titleStyle} className="text-base sm:text-lg">{title}</h3>
        </div>
        {content}
      </div>
    </div>
  );
}


function Progress({ value }: { value: number }) {
  return (
    <div className="w-full bg-gray-100 rounded-full h-2">
      <div
        className="bg-gray-400 h-2 rounded-full transition-all duration-300"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}


function SystemLogs({
  logs,
}: {
  logs: Array<{
    timestamp: string;
    level: "INFO" | "WARNING" | "ERROR";
    service: string;
    message: string;
    details: string;
  }>;
}) {
  return (
    <div className="border-none shadow-sm rounded-xl bg-white overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 style={FONTS.card_headers}>System Logs</h2>
          <p style={FONTS.card_subDescripription} className="text-gray-500 mt-1">
            Real-Time System Event Monitoring
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            style={FONTS.button_Text}
            className="cursor-pointer flex items-center justify-center gap-2 h-9 px-4 text-gray-600 border border-gray-200 bg-white rounded-lg text-sm"
          >
            <Download className="w-4 h-4" />
            Export Logs
          </button>

          <button
            style={FONTS.button_Text}
            className="cursor-pointer flex items-center justify-center gap-2 h-9 px-4 text-gray-600 border border-gray-200 bg-white rounded-lg text-sm"
          >
            <RefreshCcw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50/50 text-gray-900 font-semibold border-b border-gray-100 text-xs sm:text-sm">
            <tr>
              <th className="px-6 py-4 whitespace-nowrap w-[180px]">Timestamp</th>
              <th className="px-6 py-4 whitespace-nowrap w-[100px]">Level</th>
              <th className="px-6 py-4 whitespace-nowrap w-[150px]">Service</th>
              <th className="px-6 py-4 whitespace-nowrap">Message</th>
              <th className="px-6 py-4 whitespace-nowrap">Details</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {logs.map((log, i) => (
              <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 text-gray-600 font-mono text-xs">{log.timestamp}</td>

                <td className="px-6 py-4">
                  <span
                    className={`font-medium ${
                      log.level === "INFO"
                        ? "text-blue-500"
                        : log.level === "WARNING"
                        ? "text-orange-500"
                        : "text-red-500"
                    }`}
                  >
                    {log.level}
                  </span>
                </td>

                <td className="px-6 py-4 text-gray-700">{log.service}</td>
                <td className="px-6 py-4 text-gray-600">{log.message}</td>
                <td className="px-6 py-4 text-gray-500">{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
