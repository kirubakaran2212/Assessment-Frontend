// SLA_Metrics.tsx
import React from "react";
import { COLORS, FONTS } from "../../constant";

type Row = {
  priority: "Critical" | "High" | "Medium" | "Low" | string;
  responseTarget: string;
  ticketAssigned: string;
  complianceRate: number;
  breaches: number;
};

const rows: Row[] = [
  { priority: "Critical", responseTarget: "15 Minutes", ticketAssigned: "4 Hours", complianceRate: 96.2, breaches: 3 },
  { priority: "High", responseTarget: "1 Hour", ticketAssigned: "8 Hours", complianceRate: 94.8, breaches: 8 },
  { priority: "Medium", responseTarget: "4 Hours", ticketAssigned: "24 Hours", complianceRate: 93.5, breaches: 12 },
  { priority: "Low", responseTarget: "2 Hours", ticketAssigned: "48 Hours", complianceRate: 92.1, breaches: 18 },
];


const PriorityBadge: React.FC<{ level: string }> = ({ level }) => {
  const styleMap: Record<string, { background: string; color: string }> = {
    Critical: { background: COLORS.light_bg_red, color: COLORS.red },
    High: { background: COLORS.light_bg_orange, color: COLORS.orange },
    Medium: { background: COLORS.light_bg_yellow, color: COLORS.yellow },
    Low: { background: COLORS.light_bg_blue, color: COLORS.blue },
  };

  const badge = styleMap[level] || {
    background: COLORS.light_bg_grey,
    color: COLORS.grey,
  };

  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-[5px] text-sm font-medium shadow-sm"
      style={{
        background: badge.background,
        color: badge.color,
      }}
    >
      {level}
    </span>
  );
};

const SLA_Metrics: React.FC = () => {
  return (
    <div className="p-2">
      <div className="">
        <div
          className="rounded-lg p-6"
          style={{
            boxShadow: "0px 0px 15px 0px #0000001A",
            color: COLORS.grey,
          }}
        >
      
          <div className="mb-6">
            <h3 style={{ ...FONTS.card_headers }}>SLA Performance Metrics</h3>
            <p className="mt-1" style={{ ...FONTS.headers_description }}>
              Services Level Agreement Compliance By Priority
            </p>
          </div>

         
          <div className="overflow-x-auto">
            <table className="w-full text-left table-auto">

             
              <thead>
                <tr
                  style={{
                    backgroundColor: COLORS.light_bg_grey,
                    color: COLORS.grey,
                    ...FONTS.Table_Header,
                  }}
                >
                  <th className="p-3">Priority Level</th>
                  <th className="py-3 px-6">Response Target</th>
                  <th className="py-3 px-6">Ticket Assigned</th>
                  <th className="py-3 px-6">Compliance Rate</th>
                  <th className="py-3 pr-3">SLA Breaches</th>
                </tr>
              </thead>

              <tbody style={{ color: COLORS.grey, ...FONTS.Table_Body }}>
                {rows.map((r, idx) => (
                  <tr key={idx} className="">
                    
                    
                    <td className="p-3">
                      <PriorityBadge level={r.priority} />
                    </td>

                    
                    <td className="py-5 px-6">{r.responseTarget}</td>

                    
                    <td className="py-5 px-6">{r.ticketAssigned}</td>

                    
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-4">
                        <div className="min-w-16">{r.complianceRate.toFixed(1)}%</div>

                     
                        <div className="flex-1">
                          <div
                            className="w-full h-3 rounded-full overflow-hidden"
                            style={{ background: COLORS.light_bg_grey }}
                          >
                            <div
                              className="h-3 rounded-full"
                              style={{
                                width: `${Math.max(0, Math.min(100, r.complianceRate))}%`,
                                background: `linear-gradient(
                                  90deg,
                                  ${COLORS.primary_black} 0%,
                                  ${COLORS.primary_black} 95%,
                                  ${COLORS.light_progress_grey} 95%
                                )`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </td>

                    
                    <td className="px-5">
                      <span
                        className="inline-flex  justify-start px-3 py-1 rounded-full w-20 text-sm font-medium shadow-sm"
                        style={{
                          background: COLORS.light_bg_pink,
                          borderColor:COLORS.light_border_pink,
                          color: COLORS.pink,
                        }}
                      >
                        {r.breaches}
                      </span>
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

export default SLA_Metrics;
