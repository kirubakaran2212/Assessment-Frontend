

import { Plus, Database, Wrench, Megaphone } from "lucide-react"
import { COLORS, FONTS } from "../../constant"

export function QuickActions() {
  const actions = [
    { icon: Plus, label: "Add Organization", desc: "Create new organization" },
    { icon: Megaphone, label: "Send Platform Alert", desc: "Broadcast message to users" },
    { icon: Database, label: " Trigger Backup", desc: "Start manual backup" },
    { icon: Wrench, label: "Enable Maintenance Mode", desc: "Put system in maintenance" },
  ]

  return (

    <div>
    <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6">
      <h3 style={{...FONTS.card_headers,color:COLORS.grey}}>Quick Actions</h3>
       <h3 className=" mb-4"style={{...FONTS.large_card_description1,color:COLORS.grey}}>Platform Management Shortcut</h3>
      <div className="space-y-3 ">
        {actions.map((action, idx) => (
          <button
            key={idx}
            className="w-full flex items-start gap-3 p-3  rounded-lg shadow-md rounded-md transition-colors text-left group"
          >
            <action.icon className="w-5 h-5  mt-0.5 flex-shrink-0" />
            <div className="min-w-0 flex-1 ">
              <p style={{...FONTS.large_card_description1,color:COLORS.grey}}>{action.label}</p>
              <p style={{...FONTS.card_subDescripription,color:COLORS.grey}}>{action.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>


      <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-sm mt-4">
      <div className="mb-4">
        <h3 style={{...FONTS.card_headers,color:COLORS.grey}}>System Uptime</h3>
        <p className=" mt-0.5"style={{...FONTS.large_card_description1,color:COLORS.grey}}>99.9% SLA Compliance Tracker</p>
      </div>

 
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
        <div className="text-center mb-3">
          <div className=" text-green-600"style={{...FONTS.card_Numbers}}>99.98%</div>
          <div className=" mt-1"style={{...FONTS.chart_values,color:COLORS.grey}}>Current Uptime</div>
        </div>

       
        <div className="mb-3">
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div 
              className="bg-gray-700 h-2 rounded-full" 
              style={{ width: "99.98%" }}
            ></div>
          </div>
        </div>

       
        <div className="space-y-2 text-xs">
          <div className="flex justify-between ">
            <span style={{...FONTS.card_sub,color:COLORS.grey}}>SLA Target:</span>
            <span style={{...FONTS.percent,color:COLORS.grey}}>99.9%</span>
          </div>
          <div className="flex justify-between ">
            <span style={{...FONTS.card_sub,color:COLORS.grey}}>Downtime (30d):</span>
            <span style={{...FONTS.percent,color:COLORS.grey}}>52 minutes (last 30 days)</span>
          </div>
          <div className="flex justify-between">
            <span style={{...FONTS.card_sub,color:COLORS.grey}}>Last Incident:</span>
            <span className="text-green-600"style={{...FONTS.percent}}>None in last 7 days</span>
          </div>
        </div>
      </div>
    </div>
      
    </div>
    

    
  )
}
