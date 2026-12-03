import { COLORS, FONTS } from "../../constant";
import { useState } from "react";
import downloadImg from "../../assets/security/export.png";
import down from "../../assets/security/arrow-down.png";
import statusImg from "../../assets/security/alert.png";
import arrowImg from "../../assets/security/eye.png";
import progressImg from "../../assets/security/Containerrr.png";

interface AuditFinding {
  time: string;
  message: string;
  by: string;
}

interface Incident {
  title: string;
  code: string;
  tag: string;
  tagColor: string;
  type: string;
  Color: string;
  reportedAt: string;
  user: string;
  ip: string;
  risk: number;
  maxRisk: number;
  investigator: string;
  location: string;
  lastUpdate: string;
  incidentDetails: string;

  estimatedResolution: string;
  auditFindings: AuditFinding[];
}

const incidents: Incident[] = [
  {
    title: "Multiple Failed Login Attempts",
    code: "SEC-2024-N17 • Authentication",
    tag: "High",
    tagColor: "bg-[#9F2D00]",
    type: "Investigation",
    Color: "bg-[#FE9A00]",
    reportedAt: "2024-11-18 02:15",
    user: "sarah.j@innoseracom.com",
    ip: "185.220.101.67",
    risk: 85,
    maxRisk: 100,
    investigator: "Michael Chen",
    location: "Unknown (TOR Exit Node)",
    lastUpdate: "2024-11-18 02:40",
    incidentDetails:
      "15 failed login attempts detected from TOR network within 3 minutes",
    estimatedResolution: "6 hours",
    auditFindings: [
      {
        time: "2024-11-18 02:18",
        message: "Blocked login source",
        by: "System",
      },
      { time: "2024-11-18 02:22", message: "Account locked", by: "System" },
      {
        time: "2024-11-18 02:31",
        message: "Review started",
        by: "Michael Chen",
      },
    ],
  },

  {
    title: "Suspicious VPN Access",
    code: "SEC-2024-B12 • Network",
    tag: "critical",
    tagColor: "bg-[#9F2D00]",
    type: "open",
    Color: "bg-[#FF0004]",
    reportedAt: "2024-11-17 19:40",
    user: "daniel@innoseracom.com",
    ip: "103.24.90.77",
    risk: 56,
    maxRisk: 100,
    investigator: "Ethan Park",
    location: "Singapore",
    lastUpdate: "2024-11-17 21:10",
    incidentDetails: "User logged in from 3 unusual countries in last 6 hours",
    estimatedResolution: "12 hours",
    auditFindings: [
      { time: "2024-11-17 19:45", message: "Unexpected region", by: "System" },
      { time: "2024-11-17 20:10", message: "VPN flagged", by: "System" },
      { time: "2024-11-17 20:50", message: "Assigned", by: "Ethan Park" },
    ],
  },

  {
    title: "Unauthorized API Key Usage",
    code: "SEC-2024-R89 • Backend",
    tag: "Critical",
    tagColor: "bg-[#9F2D00]",
    type: "Investigation",
    Color: "bg-[#FE9A00]",
    reportedAt: "2024-11-18 07:55",
    user: "internal-service@api",
    ip: "44.129.20.11",
    risk: 93,
    maxRisk: 100,
    investigator: "Jenna Wilson",
    location: "London",
    lastUpdate: "2024-11-18 08:20",
    incidentDetails:
      "API key used by unauthorized server to access production database",
    estimatedResolution: "2 hours",
    auditFindings: [
      { time: "2024-11-18 08:00", message: "API key revoked", by: "System" },
      { time: "2024-11-18 08:05", message: "Traffic blocked", by: "System" },
      { time: "2024-11-18 08:15", message: "Escalated", by: "Jenna Wilson" },
    ],
  },

  {
    title: "Unusual Session Duration",
    code: "SEC-2024-T23 • Monitoring",
    tag: "Low",
    tagColor: "bg-[#9F2D00]",
    type: "Resolved",
    Color: "bg-[#00A63E]",
    reportedAt: "2024-11-16 12:30",
    user: "mike@innoseracom.com",
    ip: "172.16.203.99",
    risk: 22,
    maxRisk: 100,
    investigator: "Abigail Scott",
    location: "India",
    lastUpdate: "2024-11-16 14:10",
    incidentDetails:
      "Session remained active for 4 hours without user activity",
    estimatedResolution: "24 hours",
    auditFindings: [
      {
        time: "2024-11-16 12:40",
        message: "Marked for observation",
        by: "System",
      },
      { time: "2024-11-16 13:50", message: "Stable session", by: "System" },
      { time: "2024-11-16 14:05", message: "Auto alert closed", by: "System" },
    ],
  },

  {
    title: "Password Exposure Suspected",
    code: "SEC-2024-L01 • Authentication",
    tag: "Critical",
    tagColor: "bg-[#9F2D00]",
    Color: "bg-[#00A63E]",
    type: "Resolved",

    reportedAt: "2024-11-18 11:50",
    user: "devops@company.io",
    ip: "91.22.45.91",
    risk: 89,
    maxRisk: 100,
    investigator: "Michael Chen",
    location: "Germany",
    lastUpdate: "2024-11-18 12:15",
    incidentDetails: "User password found in leaked dark web credential dump",
    estimatedResolution: "4 hours",
    auditFindings: [
      {
        time: "2024-11-18 11:53",
        message: "Password reset issued",
        by: "System",
      },
      { time: "2024-11-18 12:00", message: "Malware check", by: "System" },
      {
        time: "2024-11-18 12:10",
        message: "Review requested",
        by: "Michael Chen",
      },
    ],
  },

  {
    title: "Credential Stuffing Detected",
    code: "SEC-2024-Q08 • Authentication",
    tag: "High",
    tagColor: "bg-[#9F2D00]",
    type: "Investigation",
    Color: "bg-[#FE9A00]",
    reportedAt: "2024-11-18 14:10",
    user: "unknown",
    ip: "185.29.200.120",
    risk: 80,
    maxRisk: 100,
    investigator: "Evan Adams",
    location: "France",
    lastUpdate: "2024-11-18 14:40",
    incidentDetails:
      "Multiple account login attempts using breached credentials list",
    estimatedResolution: "8 hours",
    auditFindings: [
      { time: "2024-11-18 14:12", message: "Rate-limit enabled", by: "System" },
      { time: "2024-11-18 14:20", message: "IP auto-blocked", by: "System" },
      {
        time: "2024-11-18 14:35",
        message: "Investigation accepted",
        by: "Evan Adams",
      },
    ],
  },
];

export default function SecurityIncidentsGrid() {
  const [filter] = useState("All Incident");

  return (
    <div
      className="mt-6 bg-white p-4 sm:p-6 rounded-xl border border-gray-100 w-full"
      style={{ boxShadow: "0px 4px 10px #0000001A" }}
    >
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
        <div>
          <h1
            className="text-lg sm:text-xl font-semibold text-gray-900"
            style={{ ...FONTS.card_headers, color: COLORS.grey }}
          >
            Security Incident Management
          </h1>

          <p
            className="text-xs sm:text-sm text-gray-500 mt-1"
            style={{ ...FONTS.headers_description, color: COLORS.grey }}
          >
            Moniter,Investigate and Resolved Security Thrests And Incidents
          </p>
        </div>

        {/* FILTER + EXPORT BUTTONS */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            className="flex items-center justify-between border border-gray-200 bg-[#4C4C4C0D] shadow-xs rounded-lg text-sm w-full sm:w-[200px]"
            style={{
              height: "48px",
              padding: "12px 16px",
              ...FONTS.large_card_subHeader2,
            }}
          >
            <span>{filter}</span>
            <img src={down} alt="download" className="w-4 h-4 object-contain" />
          </button>

          <button
            className="flex items-center border border-gray-200 shadow-xs rounded-lg text-sm w-full sm:w-[124px] cursor-pointer"
            style={{
              height: "48px",
              padding: "12px 16px",
              gap: "16px",
              ...FONTS.large_card_description5,
            }}
          >
            <img src={downloadImg} alt="download" className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* INCIDENT CARDS RESPONSIVE */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6">
        {incidents.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 shadow-sm w-full"
            style={{ boxShadow: "0px 2px 6px #00000015" }}
          >
            {/* TOP SECTION */}
            <div className="flex flex-col lg:flex-row justify-between gap-4 w-full">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#9F2D001A] border border-gray-300 flex items-center justify-center">
                  <img src={statusImg} alt="status" className="w-4 h-4" />
                </div>

                <div>
                  {/* TITLE + TAGS */}
                  <div className="flex flex-wrap items-center gap-2">
                    <h2
                      className="text-base sm:text-lg font-semibold text-gray-900"
                      style={{ ...FONTS.Table_Header, color: COLORS.grey }}
                    >
                      {item.title}
                    </h2>

                    <span
                      className={`text-xs text-white rounded-lg flex items-center justify-center ${item.tagColor}`}
                      style={{
                        width: "60px",
                        height: "28px",
                        padding: "2px 8px",
                        borderRadius: "8px",
                        ...FONTS.chart_values,
                      }}
                    >
                      {item.tag}
                    </span>

                    <span
                      className={`text-xs text-white rounded-lg flex items-center justify-center ${item.Color}`}
                      style={{
                        width: "90px",
                        height: "28px",
                        padding: "2px 8px",
                        borderRadius: "8px",
                        ...FONTS.chart_values,
                      }}
                    >
                      {item.type}
                    </span>
                  </div>

                  <p
                    className="text-xs sm:text-sm text-gray-500 mt-1"
                    style={{ ...FONTS.headers_description, color: COLORS.grey }}
                  >
                    {item.code}
                  </p>

                  <p
                    className="text-xs text-gray-500 mt-2 pr-2"
                    style={{ ...FONTS.large_card_subHeader2, color: COLORS.grey }}
                  >
                    {item.incidentDetails}
                  </p>
                </div>
              </div>

              {/* BUTTON RESPONSIVE */}
              <button
                className="border rounded-lg text-sm flex items-center w-full sm:w-[175px] justify-center sm:justify-start cursor-pointer"
                style={{
                  height: "48px",
                  padding: "12px 16px",
                  gap: "16px",
                  borderColor: "#d1d5db",
                }}
              >
                <img src={arrowImg} alt="eye" className="w-4 h-4" />
                <span
                  style={{ ...FONTS.Table_Header, color: COLORS.grey }}
                  className="text-gray-700"
                >
                  View Details
                </span>
              </button>
            </div>

            <div className="my-4"></div>

            {/* DETAILS GRID — NOW RESPONSIVE */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-sm">
              {/* All your grid items (same as before) */}
              {/* I did not modify content — only responsive classes */}
              {[
                ["Reported", item.reportedAt],
                ["Affected User", item.user],
                ["Source IP", item.ip],
                [
                  "Risk Score",
                  <span className="flex items-center gap-2" key="risk">
                    <span>{item.risk}</span>
                    <span className="flex-1 h-1 bg-gray-200 rounded-full relative overflow-hidden">
                      <span
                        className="absolute top-0 left-0 h-1 rounded-full"
                        style={{
                          width: `${(item.risk / item.maxRisk) * 100}%`,
                          backgroundImage: `url(${progressImg})`,
                          backgroundSize: "cover",
                        }}
                      ></span>
                    </span>
                  </span>,
                ],
                ["Investigator", item.investigator],
                ["Location", item.location],
                ["Last Update", item.lastUpdate],
                ["Est.Resolution", item.estimatedResolution],
              ].map(([label, value], idx) => (
                <div key={idx}>
                  <p
                    className="text-gray-500 text-xs sm:text-sm"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    {label}
                  </p>
                  <p
                    className="font-medium break-all"
                    style={{
                      ...FONTS.large_card_description5,
                      color: COLORS.grey,
                    }}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="border-t my-4"
              style={{ borderColor: "#4C4C4C4D" }}
            ></div>

            {/* AUDIT FINDINGS */}
            <p
              className="font-semibold text-gray-900 mb-3"
              style={{ ...FONTS.button_Text, color: COLORS.grey }}
            >
              Audit Findings
            </p>

            <div className="space-y-2 text-xs sm:text-sm">
              {item.auditFindings.map((log, idx) => (
                <p key={idx} className="wrap-break-word">
                  <span className="text-[#4C4C4C80]" style={{ ...FONTS.large_card_subHeader2 }}>
                    {log.time}
                  </span>{" "}
                  — {log.message}{" "}
                  <span className="text-[#4C4C4C80]" style={{ ...FONTS.large_card_subHeader2 }}>
                    by {log.by}
                  </span>
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

