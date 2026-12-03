import img1 from "../../assets/dashboard/Frame 1707483103.png";
import img2 from "../../assets/dashboard/Frame 1707483103 (1).png";
import img3 from "../../assets/dashboard/Frame 1707483103 (2).png";
import img4 from "../../assets/dashboard/Frame 1707483103 (3).png";
import img5 from "../../assets/dashboard/Frame 1707483103 (4).png";
import eyeimg from "../../assets/dashboard/Icon (23).png";
import icon1 from "../../assets/dashboard/Container (11).png";
import icon2 from "../../assets/dashboard/Container (12).png";
import icon3 from "../../assets/dashboard/Container (13).png";
import icon4 from "../../assets/dashboard/Container (14).png";
import icon5 from "../../assets/dashboard/Container (15).png";
import vectimg from "../../assets/dashboard/Vector (2).png";
import { COLORS, FONTS } from "../../constant";

interface ModuleItem {
  percentColor: string | undefined;
  icon: string | undefined;
  rank: number;
  name: string;
  category: string;
  percent: number;
  orgs: number;
  color: string;
}

const data: ModuleItem[] = [
  { rank: 1, name: "Attendance Management", category: "Core HR", percent: 98, orgs: 242, icon: img1, color: "#155DFC", percentColor: "#FFB200" }, 
  { rank: 2, name: "Leave Management", category: "Core HR", percent: 96, orgs: 237, icon: img2, color: "#155DFC", percentColor: "#9B51E0" }, 
  { rank: 3, name: "Payroll & Payslip", category: "Core HR", percent: 94, orgs: 232, icon: img3, color: "#155DFC", percentColor: "#27AE60" }, 
  { rank: 4, name: "Employee Records", category: "Core HR", percent: 99, orgs: 246, icon: img4, color: "#155DFC", percentColor: "#F2994A" },
  { rank: 5, name: "Timesheets Management", category: "Core HR", percent: 89, orgs: 220, icon: img5, color: "#155DFC", percentColor: "#EB00FF" }, 
];



const regions = [
  { region: "North America", orgs: 98, revenue: "$112.0K", growth: "+8.2%", percent: 38.7 },
  { region: "Europe", orgs: 77, revenue: "$875K", growth: "+6.5%", percent: 29.2 },
  { region: "Asia Pacific", orgs: 56, revenue: "$623K", growth: "+12.4%", percent: 21.9 },
  { region: "Latin America", orgs: 15, revenue: "$153K", growth: "+15.8%", percent: 4.6 },
  { region: "Middle East", orgs: 9, revenue: "$7.8K", growth: "+10.1%", percent: 3.2 },
];

// ---------- System Modules Dashboard ----------
const systemModules = [
  {
    icon: <img src={icon1} alt="Attendance" className="w-9 h-9" />,
    title: "Attendance Management",
    organizations: 242,
    users: "44,523",
    transactions: "1,250K",
    response: "85ms",
    satisfaction: "4.8/5.0",
    trend: "up",
    score: 98,
  },

  {
    icon: <img src={icon2} alt="Leave" className="w-9 h-9" />,
    title: "Leave Management",
    organizations: 237,
    users: "43,120",
    transactions: "285K",
    response: "92ms",
    satisfaction: "4.7/5.0",
    trend: "up",
    score: 96,
  },
  {
    icon: <img src={icon3} alt="Payroll" className="w-9 h-9" />,
    title: "Payroll & Payslip",
    organizations: 232,
    users: "42,890",
    transactions: "95K",
    response: "115ms",
    satisfaction: "4.9/5.0",
    trend: "up",
    score: 94,
  },
  {
    icon: <img src={icon4} alt="Employee" className="w-9 h-9" />,
    title: "Employee Records",
    organizations: 246,
    users: "45,200",
    transactions: "520K",
    response: "68ms",
    satisfaction: "4.6/5.0",
    trend: "up",
    score: 99,
  },
  {
    icon: <img src={icon5} alt="Timesheet" className="w-9 h-9" />,
    title: "Timesheet Management",
    organizations: 220,
    users: "38,150",
    transactions: "980K",
    response: "78ms",
    satisfaction: "4.5/5.0",
    trend: "up",
    score: 89,
  },
];


export default function TopModulesList() {
  return (
    <div className="space-y-10">

      {/* --------- Featured Ranking List --------- */}
      <div className="space-y-3">
        {data.map((item) => (
          <div
            key={item.rank}
            className="flex items-center justify-between w-full p-5 rounded-xl border border-gray-200 bg-white shadow-sm"
          >
            {/* LEFT BLOCK */}
            <div className="flex items-center gap-4">
              {/* RANK BADGE */}
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                style={{ backgroundColor: item.color }}
              >
                #{item.rank}
              </div>

              {/* ICON + TEXT */}
              <img src={item.icon} alt={item.name} className="w-9 h-9 rounded-md" />

              <div>
                <h3 className="text-base font-semibold text-gray-900" style={{ ...FONTS.Table_Header, color: COLORS.primary_gray }}>{item.name}</h3>
                <span className="text-xs text-gray-400" style={{ ...FONTS.card_subDescripription, color: COLORS.primary_gray }}>{item.category}</span>
              </div>
            </div>

            {/* RIGHT BLOCK */}
            <div className="text-right">
              <span className="text-xl font-extrabold" style={{ color: item.percentColor }}>
                {item.percent}%
              </span>

              <div className="text-[11px] text-gray-400">{item.orgs} Orgs</div>
            </div>
          </div>
        ))}
      </div>


      {/* --------- Geographic Distribution --------- */}
      <div className="w-full p-6 rounded-xl border border-gray-200 bg-white space-y-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-1" style={{ ...FONTS.Table_Header, color: COLORS.primary_gray }}>
          Geographic Distribution
        </h2>
        <p className="text-sm text-gray-500" style={{ ...FONTS.headers_description, color: COLORS.primary_gray }}>Organization density and revenue by region</p>

        {regions.map((item, index) => (
          <div key={index} className="rounded-xl border border-gray-100 shadow-sm p-5 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-gray-900" style={{ ...FONTS.button_Text, color: COLORS.primary_gray }}>{item.region}</h3>
                <span className="text-xs text-gray-400" style={{ ...FONTS.card_subDescripription, color: COLORS.primary_gray }}>{item.orgs} organizations</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
                {item.percent}%
              </span>
            </div>

            <div
              className="w-full h-[6px] rounded-full overflow-hidden bg-[#E6E6E6]"
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: index === 0 ? "100%" : "50%",
                  backgroundColor: "#0B0B14",
                }}
              />
            </div>


            <div className="flex items-center gap-8 flex-wrap text-sm">
              <div>
                <p className="text-gray-400 text-xs" style={{ ...FONTS.card_subDescripription, color: COLORS.primary_gray }}>Revenue</p>
                <p className="font-semibold text-gray-900">{item.revenue}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs ml-72" style={{ ...FONTS.card_subDescripription, color: COLORS.primary_gray }}>Growth Rate</p>
                <p className="font-semibold text-green-600 ml-72">{item.growth}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --------- System Modules Dashboard (Screenshot Layout) --------- */}
      <div className="w-full bg-white border border-gray-200 rounded-xl p-4 shadow-sm space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900" style={{ ...FONTS.Table_Header, color: COLORS.primary_gray }}>All System Modules (5)</h2>
            <p className="text-sm text-gray-500" style={{ ...FONTS.headers_description, color: COLORS.primary_gray }}>
              Comprehensive overview of all functional modules
            </p>
          </div>

          <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 rounded-lg shadow-sm hover:bg-gray-50" style={{ ...FONTS.headers_description, color: COLORS.primary_gray }}>
            <img src={eyeimg} />
            View Details
          </button>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 justify-items-stretch">

          {systemModules.map((item, index) => (
            <div
              key={index}
              className="p-5 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition flex flex-col justify-between w-full max-w-sm mx-auto"

            >
              {/* Top Row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {item.icon}
                  <div>
                    <h3 className="text-[15px] font-semibold text-gray-900 " style={{ ...FONTS.button_Text, color: COLORS.primary_gray }}>{item.title}</h3>
                    <span className="text-[11px] text-gray-400" style={{ ...FONTS.chart_values, color: COLORS.primary_gray }}>Core HR</span>
                  </div>
                </div>
                <span
                  className={`text-xs font-semibold px-1 py-[3px] rounded-lg ${index === data.length - 1
                    ? "bg-blue-500 text-white"
                    : "bg-green-400 text-white"
                    }`}
                >
                  {item.score}%
                </span>

              </div>

              {/* stats */}
              <div className="text-[11px] mt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-500" style={{ ...FONTS.chart_values, color: COLORS.primary_gray }}>Organizations</span>
                  <span className="font-semibold text-gray-900" style={{ ...FONTS.chart_values, color: COLORS.primary_gray }}>{item.organizations}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500" style={{ ...FONTS.chart_values, color: COLORS.primary_gray }}>Active Users</span>
                  <span className="font-semibold text-gray-900" style={{ ...FONTS.chart_values, color: COLORS.primary_gray }}>{item.users}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500" style={{ ...FONTS.chart_values, color: COLORS.primary_gray }}>Transactions</span>
                  <span className="font-semibold text-gray-900" style={{ ...FONTS.chart_values, color: COLORS.primary_gray }}>{item.transactions}</span>
                </div>
              </div>

              {/* ⚡ Line Under Legend */}
              <div className="w-full border-b border-gray-200 mt-3"></div>

              {/* footer */}
              <div className="pt-3 mt-1 text-[12px] flex flex-col gap-2">
                {/* Avg Response */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-500" style={{ ...FONTS.chart_values, color: COLORS.primary_gray }}>Avg Response</span>
                  <span className="font-semibold text-emerald-600" style={{ ...FONTS.chart_values }}>{item.response}</span>
                </div>

                {/* Satisfaction */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-500" style={{ ...FONTS.chart_values, color: COLORS.primary_gray }}>Satisfaction</span>
                  <span className="font-semibold text-blue-600" style={{ ...FONTS.chart_values }}>{item.satisfaction}</span>
                </div>

                {/* Trend */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-500" style={{ ...FONTS.chart_values, color: COLORS.primary_gray }}>Trend</span>
                  <span className="text-green-500 text-lg font-extrabold" style={{ ...FONTS.chart_values }}>
                    <img src={vectimg} />
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
