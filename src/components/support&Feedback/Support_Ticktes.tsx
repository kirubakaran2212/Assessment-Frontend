import React from "react";
import { Eye } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

const data = [
  {
    id: "TKT-4044-1001",
    subject: "Unable to process payroll for November",
    desc: "8 Message",
    organization: "Acme Corporation",
    category: "Payroll",
    priority: "Critical",
    status: "In Progress",
    assigned: "Sarah Williams",
    sla: "On Track"
  },
  {
    id: "TKT-4044-0998",
    subject: "Request to increase employee limit",
    desc: "1 Message",
    organization: "TechStart Inc",
    category: "Subscriptions",
    priority: "High",
    status: "Open",
    assigned: "Michael Chen",
    sla: "Warning"
  },
  {
    id: "TKT-4044-0995",
    subject: "Attendance report export not working",
    desc: "5 Messages",
    organization: "Global Solutions",
    category: "Attendance",
    priority: "Medium",
    status: "In Progress",
    assigned: "Lisa Anderson",
    sla: "On Track"
  },
   {
    id: "TKT-4044-0990",
    subject: "Integration with Slack not working",
    desc: "14 Messages",
    organization: "Innovation Labs",
    category: "Integration",
    priority: "High",
    status: "Resolved",
    assigned: "David Wilson",
    sla: "Met"
  },
   {
    id: "TKT-4044-0987",
    subject: "Request for custom report template",
    desc: "6 Messages",
    organization: "Digital Dynamics",
    category: "Reports",
    priority: "Low",
    status: "Open",
    assigned: "Jennifer White",
    sla: "On Track"
  },
   {
    id: "TKT-4044-0984",
    subject: "Mobile app login issues",
    desc: "15 Messages",
    organization: "Acme Corporation",
    category: "Mobile App",
    priority: "High",
    status: "Resolved",
    assigned: "Michael Chen",
    sla: "Met"
  },
   {
    id: "TKT-4044-0978",
    subject: "Leave balance calculation incorrect",
    desc: "18 Messages",
    organization: "TechStart Inc",
    category: "Leave Management",
    priority: "Critical",
    status: "Resolved",
    assigned: "Sarah Williams",
    sla: "Met"
  },
  {
    id: "TKT-4044-0975",
    subject: "Training module access request",
    desc: "9 Messages",
    organization: "Global Solutions",
    category: "Feature Requests",
    priority: "Medium",
    status: "In Progress",
    assigned: "David Wilson",
    sla: "On Track"
  },
  

];

const categoryColor: Record<string, { background: string; color: string }> = {
  Payroll: { background: COLORS.light_bg_grey, color: COLORS.grey },

  Subscriptions: { background: COLORS.light_bg_grey, color: COLORS.grey },
  Attendance: { background: COLORS.light_bg_grey, color: COLORS.grey },
  Integration: { background: COLORS.light_bg_grey, color: COLORS.grey },
  Reports: { background: COLORS.light_bg_grey, color: COLORS.grey },
  "Mobile App": { background: COLORS.light_bg_grey, color: COLORS.grey },
  "Leave Management": { background: COLORS.light_bg_grey, color: COLORS.grey },
 " Feature Requests": { background: COLORS.light_bg_grey, color: COLORS.grey },
};

const priorityColor: Record<string, { background: string; color: string }> = {
  Critical: { background: COLORS.light_bg_red, color: COLORS.red },
  High:     { background: COLORS.light_bg_orange, color: COLORS.orange},
  Medium:   { background: COLORS.light_bg_yellow, color: COLORS.yellow},
  Low:      { background: COLORS.light_bg_blue, color: COLORS.blue },
};

const statusColor: Record<string, { background: string; color: string }> = {
  "In Progress" :  { background: COLORS.light_bg_purple, color: COLORS.purple },
  Open:{ background: COLORS.light_bg_blue, color: COLORS.blue },
  Resolved: { background: COLORS.light_bg_green, color: COLORS.green },
};

const slaColor: Record<string, {color: string }> = {
  "On Track": { color: COLORS.blue },
  Warning: {color: COLORS.red },
   Met :{  color: COLORS.green }
};
const SupportTicketsTable:React.FC = () => {
  return (
   <div className="p-2">
     <div className="p-6  rounded-xl " style={{ boxShadow: "0px 0px 15px 0px #0000001A",}}>
      <div className="mb-6" style={{color:COLORS.grey}}>
            <h3 className="text-lg font-semibold " style={{...FONTS.card_headers}}>Support Tickets(8)</h3>
            <p className="text-sm mt-1" style={{...FONTS.headers_description}}>Active And Resolved Customer Support Requests</p>
          </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left " style={{backgroundColor:COLORS.light_bg_grey,color:COLORS.grey,...FONTS.Table_Header}}>
              <th className="py-4 px-4">Ticket ID</th>
              <th className="py-4">Subject</th>
              <th className="py-4">Organization</th>
              <th className="py-4 px-4">Category</th>
              <th className="py-4">Priority</th>
              <th className="py-4 px-2">Status</th>
              <th className="py-4">Assigned To</th>
              <th className="py-4 px-4">SLA</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody style={{color:COLORS.grey}}>
            {data.map((item, index) => (
              <tr key={index} className=" hover:bg-gray-50 align-top">
                <td className="p-4">{item.id}</td>

                
                <td className="py-4">
                  <p className="" style={{...FONTS.Table_Body}}>{item.subject}</p>
                  <p className=" mt-1" style={{...FONTS.card_subDescripription}}>{item.desc}</p>
                </td>

                <td className="py-4 " style={{...FONTS.Table_Body}}>{item.organization}</td>

             
                <td className="py-3">
  <span
    className="px-4 py-1 rounded-[5px]"
    style={{
      background: categoryColor[item.category]?.background,
      color: categoryColor[item.category]?.color,
    }}
  >
    {item.category}
  </span>
</td>


               <td className="py-4">
  <span
    className="px-4 py-1 rounded-[5px] text-xs font-medium"
    style={{
      background: priorityColor[item.priority]?.background,
      color: priorityColor[item.priority]?.color,
    }}
  >
    {item.priority}
  </span>
</td>


               <td className="py-4">
  <span
    className="px-4 py-1 rounded-[5px] text-xs font-medium"
    style={{
      background: statusColor[item.status]?.background,
      color: statusColor[item.status]?.color,
    }}
  >
      {item.status}
  </span>
</td>


                <td className="py-4">{item.assigned}</td>

               <td className="py-4">
  <span
    className="px-4 py-1 rounded-[5px] font-medium"
    style={{

      color: slaColor[item.sla]?.color,
    }}
  >
    {item.sla}
  </span>
</td>

                <td className="py-4 px-8">
                  <Eye className="w-5 h-5 cursor-pointer hover:text-black" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
   </div>
   
  
  );
};

export default SupportTicketsTable;
