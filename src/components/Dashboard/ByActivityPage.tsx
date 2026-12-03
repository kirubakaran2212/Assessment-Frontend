import icon1 from "../../assets/dashboard/Frame 1707483103 (5).png";
import icon2 from "../../assets/dashboard/Frame 1707483103 (6).png";
import icon3 from "../../assets/dashboard/Frame 1707483103 (7).png";
import icon4 from "../../assets/dashboard/Frame 1707483103 (8).png";
import icon5 from "../../assets/dashboard/Frame 1707483103 (9).png";
import { COLORS, FONTS } from "../../constant";

const data = [
  {
    rank: 1,
    title: "Audit Logs",
    category: "Compliance",
    value: "2,450K",
    icon: icon1,
  },
  {
    rank: 2,
    title: "Attendance Management",
    category: "Core HR",
    value: "1,250K",
    icon: icon2,
  },
  {
    rank: 3,
    title: "Timesheet Management",
    category: "Core HR",
    value: "980K",
    icon: icon3,
  },
  {
    rank: 4,
    title: "Canteen Management",
    category: "Services",
    value: "896K",
    icon: icon4,
  },
  {
    rank: 5,
    title: "Employee Records",
    category: "Core HR",
    value: "520K",
    icon: icon5,
  },
];

// 🔥 Function to apply color based on ranking order
const getColorByRank = (rank) => {
  switch (rank) {
    case 1:
      return "#647488"; 
    case 2:
      return "#3B82F6"; 
    case 3:
      return "#8B5CF6"; 
    case 4:
      return "#F59E0B"; 
    case 5:
      return "#6366F1"; 
    default:
      return "#6B7280"; 
  }
};

export default function RankingList() {
  return (
    <div className="space-y-4 w-full">
      {data.map((item, index) => (
        <div
          key={index}
          className="flex justify-between items-center bg-white shadow-sm rounded-xl p-5"
        >
          {/* Rank Box */}
          <div className="flex items-center gap-3">
            <span className="bg-green-500 text-white rounded-lg px-3 py-1 font-semibold text-sm">
              #{item.rank}
            </span>

            {/* Icon + Title */}
            <div className="flex items-center gap-3">
              <img src={item.icon} className="w-7 h-7" alt="" />

              <div>
                <h3 className="text-[15px] font-semibold" style={{ ...FONTS.button_Text, color: COLORS.primary_gray }}>{item.title}</h3>
                <p className="text-[11px] text-gray-400" style={{ ...FONTS.card_subDescripription, color: COLORS.primary_gray }}>{item.category}</p>
              </div>
            </div>

          </div>

          {/* Value */}
          <div className="text-right">
            <p
              className="text-[24px] font-bold leading-tight"
              style={{ color: getColorByRank(item.rank) }}
            >
              {item.value}
            </p>
            <span className="text-xs text-gray-400" style={{ ...FONTS.card_subDescripription, color: COLORS.primary_gray }}>Transactions</span>
          </div>
        </div>
      ))}
    </div>
  );
}
