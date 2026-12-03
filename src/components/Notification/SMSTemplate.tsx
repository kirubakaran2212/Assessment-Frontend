import { COLORS, FONTS } from "../../constant";

interface NotificationCard {
  title: string;
  category: string;
  message: string;
  timesUsed: number;
  deliveryRate: number;
}

const NotificationCardsUI: React.FC = () => {
  const cards: NotificationCard[] = [
    {
      title: "Attendance Reminder",
      category: "Leave Management",
      message:
        "Hi {{name}}, you haven't marked attendance today. Please check-in via the app. - HR",
      timesUsed: 8945,
      deliveryRate: 99.2,
    },
    {
      title: "Leave Approved",
      category: "Leave",
      message:
        "Your {{leave_type}} from {{start_date}} to {{end_date}} has been approved. Enjoy!",
      timesUsed: 4533,
      deliveryRate: 98.8,
    },
    {
      title: "Meeting Reminder",
      category: "Meetings",
      message:
        "Reminder: {{meeting_title}} at {{time}} in {{location}}. See you there!",
      timesUsed: 3021,
      deliveryRate: 97.5,
    },
  ];

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 shadow-sm w-full"
            >
           
              <div className="p-3 sm:p-4 flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 words">
                    {card.title}
                  </h3>
                  <span className="px-2 sm:px-3 py-1 bg-[#00A63E] text-white text-xs font-medium rounded-lg whitespace-nowrap">
                    Active
                  </span>
                </div>
                <button className="text-gray-400 hover:text-gray-600 shrink-0 ml-2">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"
                      style={{
                        ...FONTS.headers_description,
                        color: COLORS.grey,
                      }}
                    />
                  </svg>
                </button>
              </div>

              <div className="px-3 sm:px-4">
                <span
                  className="inline-block px-2 sm:px-3 py-1 bg-gray-100 text-xs font-medium rounded border border-gray-300"
                  style={{
                    ...FONTS.card_Descripription,
                    color: COLORS.grey,
                  }}
                >
                  {card.category}
                </span>
              </div>

           
              <div className="p-3 sm:p-4">
                <div className="bg-gray-50 rounded-lg p-3 sm:p-4 border border-gray-200">
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed words">
                    {card.message}
                  </p>
                  <p
                    className="text-xs text-gray-500 mt-2"
                    style={{
                      color: COLORS.grey,
                    }}
                  >
                    83 characters
                  </p>
                </div>
              </div>

              <div className="px-3 sm:px-4 pb-3 sm:pb-4 flex items-center gap-4 sm:gap-8 lg:gap-16">
                <div className="flex-1">
                  <p
                    className="text-xs"
                    style={{
                      color: COLORS.grey,
                    }}
                  >
                    Times Used
                  </p>
                  <p
                    className="text-sm sm:text-base font-semibold"
                    style={{
                      color: COLORS.grey,
                    }}
                  >
                    {card.timesUsed.toLocaleString()}
                  </p>
                </div>
                <div className="flex-1">
                  <p
                    className="text-xs"
                    style={{
                      color: COLORS.grey,
                    }}
                  >
                    Delivery Rate
                  </p>
                  <p
                    className={`text-sm sm:text-base font-semibold ${
                      card.deliveryRate >= 99
                        ? "text-green-600"
                        : card.deliveryRate >= 98
                        ? "text-green-500"
                        : "text-green-500"
                    }`}
                  >
                    {card.deliveryRate}%
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationCardsUI;
