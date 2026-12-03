import { Users, Calendar, Megaphone, Stamp, DollarSign } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

const modules = [
  {
    badge: "#1",
    icon: Users,
    iconBg: "bg-purple-100 text-purple-500",
    title: "Employee Records",
    category: "Core HR",
    activeUsers: "45,200",
  },
  {
    badge: "#2",
    icon: Calendar,
    iconBg: "bg-blue-100 text-blue-500",
    title: "Attendance Management",
    category: "Core HR",
    activeUsers: "44,523",
  },
  {
    badge: "#3",
    icon: Megaphone,
    iconBg: "bg-red-100 text-red-500",
    title: "Announcement Hub",
    category: "Engagement",
    activeUsers: "44,120",
  },
  {
    badge: "#4",
    icon: Stamp,
    iconBg: "bg-green-100 text-green-500",
    title: "Leave Management",
    category: "Core HR",
    activeUsers: "43,120",
  },
  {
    badge: "#5",
    icon: DollarSign,
    iconBg: "bg-yellow-100 text-yellow-500",
    title: "Payroll & Payslip",
    category: "Core HR",
    activeUsers: "42,890",
  },
];

const getActiveUserColor = (value) => {
  if (value >= 45200) return "#4E4FEB"; 
  if (value >= 44500) return "#3B82F6"; 
  if (value >= 44100 && value < 44500) return "#EF4444"; 
  if (value >= 43100 && value < 44100) return "#22C55E"; 
  return "#F59E0B"; 
};



export default function ByActivityPage() {
  return (
    <div className="space-y-4">
      {modules.map((m, i) => (
        <div
          key={i}
          className="w-full shadow-sm rounded-2xl bg-white p-5 flex items-center justify-between transition hover:shadow-md"
        >
          {/* Left Side */}
          <div className="flex items-center gap-4">
            {/* Badge */}
            <span className="text-white bg-[#D115FC] px-3 py-1 text-sm font-semibold rounded-xl">
              {m.badge}
            </span>

            {/* Icon */}
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${m.iconBg}`}>
              <m.icon size={22} />
            </div>

            {/* Text */}
            <div>
              <h3 className="text-[15px] font-semibold text-gray-800" style={{ ...FONTS.button_Text, color: COLORS.primary_gray }}>{m.title}</h3>
              <p className="text-[13px] text-gray-500" style={{ ...FONTS.card_subDescripription, color: COLORS.primary_gray }}>{m.category}</p>
            </div>
          </div>

          {/* Right Side */}
          <div className="text-right">
            <p
              className="text-[22px] font-bold leading-tight"
              style={{ color: getActiveUserColor(m.activeUsers.replace(/,/g, "")) }}
            >
              {m.activeUsers}
            </p>

            <p className="text-[12px] text-gray-500" style={{ ...FONTS.card_subDescripription, color: COLORS.primary_gray }}>Active Users</p>
          </div>
        </div>
      ))}
    </div>
  );
}
