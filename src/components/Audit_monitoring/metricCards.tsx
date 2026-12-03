
import total from "../../assets/Audit/onboardIcon.png"
import active from "../../assets/Audit/progressIcon.png"
import system from "../../assets/Audit/completedIcon.png"
import revenue from "../../assets/Audit/avgIcon.png"
import { COLORS, FONTS } from "../../constant"
import type { MetricProps } from "../../Datatypes/auditDataTypes"



function MetricCard({ label, value, change, onlineCount, icon, color, barColor }: MetricProps) {
  const barHeights = [24, 25, 25, 27, 28, 29, 30, 31, 32, 33, 34, 35]

  return (
    <div className="bg-white shadow-md rounded-lg p-4 md:p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2 rounded-lg ${color} bg-opacity-15`}>
         <img 
  src={icon}
  alt=""
  className={`object-contain ${
    icon === revenue ? "w-14 h-14" : "w-10 h-10"
  }`}
/>

        </div>
        <p className="md:text-base" style={{...FONTS.report_btn,color:COLORS.grey}}>{label}</p>
      </div>


      <div className="flex items-baseline gap-3 mb-4">
        <p className="md:text-3xl" style={{...FONTS.headers,color:COLORS.button_black}}>{value}</p>
        <p className={`text-xs md:text-sm font-semibold ${color}`}>{change}</p>
        {onlineCount && <p className="text-xs md:text-sm text-gray-600"style={{...FONTS.large_card_description1,color:COLORS.grey}}>{onlineCount}</p>}
      </div>

     
      <div className="flex items-end gap-1 h-12">
        {barHeights.map((height, i) => (
          <div
            key={i}
            className={`flex-1 rounded-sm ${barColor}`}
            style={{ height: `${height}px` }}
          />
        ))}
      </div>
    </div>
  )
}

export function MetricCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">

      <MetricCard
        label="Total Organizations"
        value="307"
        change="+1"
        onlineCount="+5.1% vs last month"
        icon={total}
        color="text-blue-600"
        barColor="bg-blue-200"
      />

      <MetricCard
        label="Public Users"
        value="43,892"
        change="+4.3%"
        onlineCount="+12,947 Online"
        icon={active}
        color="text-green-600"
        barColor="bg-green-200"
      />

      <MetricCard
        label="System Uptime"
        value="99.98%"
        change="+0.02%"
          onlineCount="99.9% SLA"
        icon={system}
        color="text-emerald-600"
        barColor="bg-emerald-200"
      />

      <MetricCard
        label="Monthly Recurring Revenue"
        value="$284.8K"
        change="+4.2%"
          onlineCount="Open Rate 2.1%"
        icon={revenue}
        color="text-amber-500"
        barColor="bg-yellow-200"
      />

    </div>
  )
}
