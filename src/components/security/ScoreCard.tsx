import React from "react";
import { COLORS, FONTS } from "../../constant";

interface ScoreCardProps {
  title: string;
  value: string | number;
  subText?: string;
  icon: React.ReactNode;
  iconBg?: string;
}

const ScoreCard: React.FC<ScoreCardProps> = ({
  title,
  value,
  subText,
  icon,
  iconBg = "bg-gray-200",
}) => {
  return (
    <div
      className="
        w-full
        bg-white
        rounded-2xl 
        shadow-sm
        border border-gray-200
        p-3 sm:p-4 md:p-6
        flex flex-col
        min-h-[120px] sm:min-h-[140px]
      "
      style={{ opacity: 1, boxShadow: "0px 4px 10px #0000001A" }}
    >
      {/* Icon + Title */}
      <div className="flex items-center gap-3 mb-3 sm:mb-4">
        <div
          className={`
            w-8 h-8 sm:w-10 sm:h-10
            rounded-lg 
            flex items-center justify-center 
            ${iconBg} text-white
            shrink-0
          `}
        >
          {icon}
        </div>

        <h3 style={{...FONTS.icontitle,color:COLORS.gray}} 
          className="
            text-xs sm:text-sm md:text-base
            font-semibold
            leading-tight
            truncate
          "
        >
          {title}
        </h3>
      </div>

      {/* Value + Subtext */}
      <div className="flex items-end justify-between w-full">
        <div
          className="
            text-lg sm:text-xl md:text-2xl
            font-bold
            whitespace-nowrap
            overflow-hidden
            text-ellipsis
          "
style={{...FONTS.Large_card_Numbers,color:COLORS.primary_black}}        >
          {value}
        </div>

        {subText && (
          <div
            className="
              text-[10px] sm:text-xs md:text-sm
              pb-1
              max-w-20 sm:max-w-[100px] md:max-w-[120px]
              whitespace-nowrap
              overflow-hidden
              text-ellipsis
              text-right
            "
style={{...FONTS.Tab,color:COLORS.gray}}          >
            {subText}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScoreCard;
