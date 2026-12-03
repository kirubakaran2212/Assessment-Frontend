
import React from "react";
import { COLORS, FONTS } from "../../constant";
import starIcon from "../../assets/Support&feedback/starIcon.png"

const rows = [
  {
    title: "Unable to process payroll for November",
      subtitle: "8 Message",
    status: "Online",
    assigned: 67,
    resolved: 58,
    avgResponse: "1.8 Hours",
    assignedTo: "2.1 Hours",
    satisfaction: 4.8,
  },
  {
    title: "Request to increase employee limit",
     subtitle: "1 Message",
    status: "Online",
    assigned: 54,
    resolved: 51,
    avgResponse: "2.1 Hours",
    assignedTo: "7.2 Hours",
    satisfaction: 3.5,
  },
  {
    title: "Attendance report export not working",
    subtitle: "5 Message",
    status: "Online",
    assigned: 48,
    resolved: 45,
    avgResponse: "2.4 Hours",
    assignedTo: "8.9 Hours",
    satisfaction: 4.8,
  },
  {
    title: "Integration with Slack not working",
    subtitle: "12 Message",
    status: "Busy",
    assigned: 41,
    resolved: 38,
    avgResponse: "13.0 Hours",
    assignedTo: "9.4 Hours",
    satisfaction: 2.9,
  },
  {
    title: "Request for custom report template",
    subtitle: "6 Message",
    status: "Online",
    assigned: 35,
    resolved: 32,
    avgResponse: "2.8 Hours",
    assignedTo: "10.2 Hours",
    satisfaction: 4.7,
  },
];

const StatusBadge = ({ status }: { status: string }) => {
  const base = "inline-flex text-xs font-medium px-3 py-1 rounded-full shadow-sm";

  if (status === "Online")
    return (
      <span
        className={base}
        style={{ background: COLORS.light_bg_green, color: COLORS.green }}
      >
        Online
      </span>
    );

  if (status === "Busy")
    return (
      <span
        className={base}
        style={{ background: COLORS.light_bg_orange, color: COLORS.orange }}
      >
        Busy
      </span>
    );

  
};


const Star = ({ value }: { value: number }) => {
 
  return (
    <div className="flex items-center gap-2">
      <img src={starIcon} alt="star" className="w-4 h-4" />
      <span className="text-sm font-medium">{value.toFixed(1)}</span>
    </div>
  );
};

const SupportTeamPerformance: React.FC = () => {
  return (
    <div >
      <div className="p-2" >
        <div className="rounded-lg p-6" style={{ boxShadow: "0px 0px 15px 0px #0000001A",color:COLORS.grey}}>
          <div className="mb-6">
            <h3 className=" "  style={{...FONTS.card_headers}}>Support Team Performance</h3>
            <p className=" mt-1" style={{...FONTS.headers_description}}>Individual Agent Metrics And Productivity</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left table-auto">
              <thead>
                <tr className="" style={{backgroundColor:COLORS.light_bg_grey,...FONTS.card_headers}}>
                  <th className="py-3 pl-3 pr-6">Agent</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6">Ticket Assigned</th>
                  <th className="py-3 px-6">Ticket Resolved</th>
                  <th className="py-3 px-6">Avg Response</th>
                  <th className="py-3 px-6">Assigned To</th>
                  <th className="py-3 pr-3">Satisfaction</th>
                </tr>
              </thead>
              <tbody className="" style={{...FONTS.Table_Body ,color:COLORS.grey}}>
                {rows.map((r, i) => (
                  <tr key={i} className="align-top border-b last:border-b-0 border-gray-100">
                    <td className="py-5 pl-3 pr-6 align-top">
                      <div className="flex flex-col">
                        <span className="" style={{...FONTS.large_card_description3}}>{r.title}</span>
                        <span className=" mt-1" style={{...FONTS.headers_description}}>{r.subtitle}</span>
                      </div>
                    </td>

                    <td className="py-5 px-6 align-top">
                      <StatusBadge status={r.status} />
                    </td>

                    <td className="py-5 px-6 align-top">
                      <div className="">{r.assigned}</div>
                    </td>

                    <td className="py-5 px-6 align-top">
                      <div className="">{r.resolved}</div>
                    </td>

                    <td className="py-5 px-6 align-top">
                      <div className="">{r.avgResponse}</div>
                    </td>

                    <td className="py-5 px-6 align-top">
                      <div className="">{r.assignedTo}</div>
                    </td>

                    <td className="py-5 pr-3 align-top">
                      <div className="flex items-center justify-end">
                        <Star value={r.satisfaction} />
                      </div>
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
}

export default SupportTeamPerformance;