import React from "react";
import { Bell } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

interface NotificationCard {
  title: string;
  category: string;
  heading: string;
  message: string;
  buttonText: string;
  timesUsed: number;
}

const NotificationCardsUI: React.FC = () => {
  const cards: NotificationCard[] = [
    {
      title: "Attendance Reminder",
      category: "Tasks",
      heading: "New Task Assigned",
      message: "{{assigner_name}} assigned you a task:\n{{task_title}}",
      buttonText: "View Task",
      timesUsed: 15623,
    },
    {
      title: "Leave Approved",
      category: "Documents",
      heading: "Document Shared With You",
      message: "{{sender_name}} shared\n{{document_name}}* with you",
      buttonText: "View Document",
      timesUsed: 8940,
    },
    {
      title: "Meeting Reminder",
      category: "Approvals",
      heading: "Pending Approval",
      message: "You have {{count}} pending approval\nrequests",
      buttonText: "Review Now",
      timesUsed: 23450,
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
                  <h3
                    className="text-sm sm:text-base font-semibold -words"
                    style={{
                      ...FONTS.Table_Header,
                      color: COLORS.grey,
                    }}
                  >
                    {card.title}
                  </h3>
                  <span className="px-2 sm:px-3 py-1 bg-green-600 text-white text-xs font-medium rounded whitespace-nowrap">
                    Active
                  </span>
                </div>
                <button className="text-gray-400 hover:text-gray-600 shrink-0 ml-2">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5  cursor-pointer
"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                  </svg>
                </button>
              </div>

              <div className="px-3 sm:px-4 pb-3">
                <span
                  className="inline-block px-2 sm:px-3 py-1 bg-white text-gray-600 text-xs font-medium rounded-lg border border-gray-300"
                  style={{
                    ...FONTS.card_subDescripription,
                    color: COLORS.grey,
                  }}
                >
                  {card.category}
                </span>
              </div>

              <div className="px-3 sm:px-4 pb-3 sm:pb-4">
                <div className="bg-blue-50 rounded-lg p-3 sm:p-4">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="shrink-0 w-8 h-8 sm:w-9 sm:h-9 bg-blue-500 rounded-full flex items-center justify-center">
                      <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 mb-1 sm:mb-2 words">
                        {card.heading}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line mb-2 sm:mb-3 words">
                        {card.message}
                      </p>
                      <button
                        className="px-3 sm:px-4 py-1 sm:py-1.5 bg-black text-white text-xs font-medium rounded hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer
"
                      >
                        {card.buttonText}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-3 sm:px-4 pb-3 sm:pb-4">
                <p className="text-xs sm:text-sm text-gray-500 mb-0.5">
                  Times Used
                </p>
                <p
                  className="text-sm font-normal"
                  style={{
                    color: COLORS.grey,
                  }}
                >
                  {card.timesUsed.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationCardsUI;
