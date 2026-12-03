
import { COLORS, FONTS } from "../../constant"
import type { CategoryCardProps } from "../../Datatypes/auditDataTypes"


export function CategoryCard({
  icon,
  title,
  modules,
  adoption,
  users,
  borderColor,
  bgColor,
}: CategoryCardProps) {
  return (
    <div
      className={`rounded-xl p-4 shadow-sm border ${borderColor} ${bgColor} `}
    >
     
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${bgColor} `}>
          {icon}
        </div>

        <div>
          <p style={{ ...FONTS.button_Text, color: COLORS.grey }}>{title}</p>
          <p style={{ ...FONTS.card_subDescripription, color: COLORS.grey }}>{modules}</p>
        </div>
      </div>

     
      <div className="flex items-center justify-between w-full mb-1">
        <p style={{ ...FONTS.card_subDescripription, color: COLORS.grey }}>Adoption:</p>
        <p style={{ ...FONTS.percent, color: COLORS.grey }}>{adoption}</p>
      </div>

    
      <div className="w-full h-1.5 bg-gray-200 rounded-full mb-2 relative">
        <div
          className="h-1.5 bg-gray-700 rounded-full"
          style={{ width: adoption }}
        ></div>
      </div>

    
      <div className="flex items-center justify-between w-full mt-1">
        <p style={{ ...FONTS.card_subDescripription, color: COLORS.grey }}>Users:</p>
        <p style={{ ...FONTS.percent, color: COLORS.grey }}>{users}</p>
      </div>
    </div>
  )
}
