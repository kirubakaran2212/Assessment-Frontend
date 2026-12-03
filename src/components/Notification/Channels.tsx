import React from "react";
import { Settings } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

interface Channel {
  title: string;
  provider: string;
  usageToday: string;
  usageCurrent: number;
  usageTotal: number;
  deliveryRate: string;
}

const NotificationChannelsUI: React.FC = () => {
  const channels: Channel[] = [
    {
      title: "Email",
      provider: "Send Grid",
      usageToday: "12,847/100,00",
      usageCurrent: 12847,
      usageTotal: 100000,
      deliveryRate: "98.7%",
    },
    {
      title: "SMS",
      provider: "Twilio",
      usageToday: "4,523/100,00",
      usageCurrent: 4523,
      usageTotal: 100000,
      deliveryRate: "99.2%",
    },
    {
      title: "Push",
      provider: "Firebase",
      usageToday: "23,450/200,00",
      usageCurrent: 23450,
      usageTotal: 200000,
      deliveryRate: "96.5%",
    },
    {
      title: "In-App",
      provider: "Internal",
      usageToday: "45,892/999,999",
      usageCurrent: 45892,
      usageTotal: 999999,
      deliveryRate: "100%",
    },
  ];

  const getProgressPercentage = (current: number, total: number) => {
    return (current / total) * 100;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {channels.map((channel, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 sm:p-5 lg:p-6"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-2">
                <h3
                  className="text-sm sm:text-base font-semibold text-gray-900 words"
                  style={{
                    ...FONTS.Table_Header,
                    color: COLORS.grey,
                  }}
                >
                  {channel.title}
                </h3>
                <span className="px-2 sm:px-3 py-1 bg-green-600 text-white text-xs font-medium rounded whitespace-nowrap shrink-0 ml-2">
                  Active
                </span>
              </div>

              <p
                className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 words"
                style={{
                  ...FONTS.large_card_description1,
                  color: COLORS.grey,
                }}
              >
                {channel.provider}
              </p>

              <div className="mb-2">
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-xs sm:text-sm text-gray-600 words"
                    style={{
                      ...FONTS.chart_legend,
                      color: COLORS.grey,
                    }}
                  >
                    Usage Today
                  </span>
                  <span className="text-xs sm:text-sm text-gray-900 whitespace-nowrap ml-2">
                    {channel.usageToday}
                  </span>
                </div>

                <div className="w-full h-1.5 sm:h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gray-800 rounded-full"
                    style={{
                      width: `${getProgressPercentage(
                        channel.usageCurrent,
                        channel.usageTotal
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mb-4 sm:mb-6 mt-3 sm:mt-4">
                <span
                  className="text-xs sm:text-sm text-gray-600 words"
                  style={{
                    ...FONTS.large_card_description1,
                    color: COLORS.grey,
                  }}
                >
                  Delivery Rate
                </span>
                <span className="text-xs sm:text-sm font-medium text-gray-900 whitespace-nowrap ml-2">
                  {channel.deliveryRate}
                </span>
              </div>

              <button
                className="flex items-center justify-center gap-2 w-full py-2 text-xs sm:text-sm text-gray-600 bg-white shadow-lg rounded transition-colors hover:bg-gray-50 cursor-pointer
"
                style={{
                  ...FONTS.large_card_description2,
                  color: COLORS.grey,
                }}
              >
                <Settings
                  className="w-3 h-3 sm:w-4 sm:h-4 cursor-pointer
"
                />
                Configure
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationChannelsUI;
