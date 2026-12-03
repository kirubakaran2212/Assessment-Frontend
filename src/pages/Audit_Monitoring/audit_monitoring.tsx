import { QuickActions } from "../../components/Audit_monitoring/actions";
import { CategoryGrid } from "../../components/Audit_monitoring/categoryGrid";
import { MetricCards } from "../../components/Audit_monitoring/metricCards";
import {  Download} from "lucide-react"
import { COLORS,FONTS } from "../../constant"
import bell from "../../assets/Audit/notification.svg"
import filter from "../../assets/Audit/filter.png"
import refresh from "../../assets/Audit/refresh-2.png"
import RevenueTrends from "../../components/Audit_monitoring/revenue";
import AuditLogs from "../../components/Audit_monitoring/auditLogs";


export default function Audit_Monitoring() {
  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
             <div>
               <h1 style={{...FONTS.chart_Header,color:COLORS.header_red}}>Audit & Monitoring</h1>
               <p className=" mt-1"  style={{...FONTS.card_sub,color:COLORS.grey}} >Real-Time Analytics Dashboard.Live system monitoring across 27 modules.Last updated:Just-now</p>
             </div>
       
             <div className="flex flex-wrap gap-2">
               <button style={{...FONTS.chart_legend,color:COLORS.grey}} className="px-3 md:px-4 py-2  md:text-sm  bg-white  rounded-md shadow-md transition-colors flex items-center gap-1" >
                
                 <img src={bell} className="w-5 h-5 mr-2" />
                  Last 6 Months
               </button>
               <button style={{...FONTS.chart_legend,color:COLORS.grey}} className="px-3 md:px-4 py-2  md:text-sm shadow-md bg-white  rounded-md  transition-colors flex items-center gap-1" >
               <img src={filter} className="w-5 h-5 mr-2" />
                 Company
                
               </button>
               <button style={{...FONTS.chart_legend,color:COLORS.grey}} className="px-3 md:px-4 py-2  md:text-sm shadow-md bg-white  rounded-md  transition-colors flex items-center gap-1" >
                 <Download className="w-5 h-5 mr-2" />
                 Export
               </button>
               <button style={{...FONTS.chart_legend,color:COLORS.white}} className="px-3 md:px-4 py-2  md:text-sm bg-black text-white rounded-md transition-colors flex items-center gap-1" >
                <img src={refresh} className="w-5 h-5 mr-2" />
                 Refresh
               </button>
             </div>
           </div>
        <MetricCards />
        <CategoryGrid />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 ">
            <RevenueTrends/>
          </div>
          <div className="space-y-6">
            <QuickActions />
           
          </div>
        </div>

        <AuditLogs/>
      </div>
    </main>
  )
}
