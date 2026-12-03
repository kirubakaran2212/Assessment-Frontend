import React, { useState } from "react";
import { Plus, X, Send, ChevronDown } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

interface Message {
  title: string;
  status: "Scheduled" | "Sent";
  category: string;
  categoryColor: string;
  description: string;
  channels: string[];
  target: string;
  recipients: number;
  sent: number | string;
  scheduledFor: string;
}

const BroadcastMessagesUI: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("System Maintenance Notice");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("");
  const [audience, setAudience] = useState("");
  const [schedule, setSchedule] = useState("");

  const messages: Message[] = [
    {
      title: "System Maintenance Notice",
      status: "Scheduled",
      category: "System",
      categoryColor: "gray",
      description:
        "HRMS will undergo scheduled maintenance on Nov 15, 2024 from 10 PM to 2 AM",
      channels: ["Email", "SMS", "In-App"],
      target: "All Users",
      recipients: 2458,
      sent: 0,
      scheduledFor: "2024-11-14 18:00:00",
    },
    {
      title: "New Feature Release",
      status: "Sent",
      category: "Announcement",
      categoryColor: "gray",
      description:
        "Exciting news! The new Performance Appraisal module is now live.",
      channels: ["Email", "In-App"],
      target: "All Organizations",
      recipients: 2458,
      sent: 2458,
      scheduledFor: "72.5%",
    },
    {
      title: "Policy Update Reminder",
      status: "Sent",
      category: "Alert",
      categoryColor: "gray",
      description:
        "Please review and acknowledge the updated HR policies by Nov 20, 2024",
      channels: ["Email", "SMS", "In-App"],
      target: "HR Admin",
      recipients: 247,
      sent: 247,
      scheduledFor: "89.7%",
    },
  ];

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSendBroadcast = () => {
   
    console.log({
      title,
      message,
      type,
      audience,
      schedule,
    });
    closeModal();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1
              className="text-xl sm:text-2xl font-semibold mb-1"
              style={{
                ...FONTS.card_headers,
                color: COLORS.grey,
              }}
            >
              Broadcast Messages
            </h1>
            <p
              className="text-sm text-gray-500"
              style={{
                ...FONTS.headers_description,
                color: COLORS.grey,
              }}
            >
              System-Wide Announcements And Alerts
            </p>
          </div>
          <button
            className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors w-full sm:w-auto"
            onClick={openModal}
          >
            <Plus className="w-4 h-4" />
            New Broadcast
          </button>
        </div>

   
        <div className="space-y-4 sm:space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6"
            >
           
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-4">
                <h3
                  className="text-base font-bold -words"
                  style={{
                    ...FONTS.Table_Body_2,
                    color: COLORS.grey,
                  }}
                >
                  {message.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span
                    className={`px-2 sm:px-3 py-1 text-xs font-medium rounded whitespace-nowrap ${
                      message.status === "Scheduled"
                        ? "bg-purple-500 text-white"
                        : "bg-green-600 text-white"
                    }`}
                  >
                    {message.status}
                  </span>
                  <span
                    className="px-2 sm:px-3 py-1 bg-gray-100 text-xs font-medium rounded border border-gray-300 whitespace-nowrap"
                    style={{
                      ...FONTS.card_Descripription,
                      color: COLORS.grey,
                    }}
                  >
                    {message.category}
                  </span>
                </div>
              </div>

           
              <p
                className="text-sm mb-4 words"
                style={{
                  ...FONTS.card_Descripription,
                  color: COLORS.grey,
                }}
              >
                {message.description}
              </p>

       
              <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                {message.channels.map((channel, idx) => (
                  <span
                    key={idx}
                    className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded border border-gray-300 whitespace-nowrap"
                    style={{
                      ...FONTS.card_Descripription,
                      color: COLORS.grey,
                    }}
                  >
                    {channel}
                  </span>
                ))}
              </div>

           
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 pt-4 border-t border-gray-300">
                <div>
                  <p
                    className="text-xs text-gray-500 mb-1"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Target
                  </p>
                  <p
                    className="text-sm font-normal text-gray-900 words"
                    style={{
                      ...((FONTS as any).heading || FONTS.headers),
                      color: COLORS.grey,
                    }}
                  >
                    {message.target}
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs text-gray-500 mb-1"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Recipients
                  </p>
                  <p className="text-sm font-normal text-gray-900">
                    {message.recipients.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs text-gray-500 mb-1"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Sent
                  </p>
                  <p className="text-sm font-normal text-gray-900">
                    {typeof message.sent === "number"
                      ? message.sent.toLocaleString()
                      : message.sent}
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs text-gray-500 mb-1"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Scheduled For
                  </p>
                  <p className="text-sm font-normal text-gray-900 words">
                    {message.scheduledFor}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
       
          <div
            className="fixed inset-0 backdrop-blur-sm"
            onClick={closeModal}
          />

      
          <div className="relative bg-white rounded-lg shadow-xl w-full max-w-lg mx-2 sm:mx-4">
      
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
              <div className="flex-1">
                <h2
                  className="text-lg font-semibold text-gray-800 words"
                  style={{
                    ...FONTS.card_headers,
                    color: COLORS.grey,
                  }}
                >
                  Send Broadcast Message
                </h2>
                <p
                  className="text-sm text-gray-500 mt-0.5 words"
                  style={{
                    ...FONTS.card_Descripription,
                    color: COLORS.grey,
                  }}
                >
                  Send a message to all users or specific groups
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-900 text-white hover:bg-gray-800 transition-colorsshrink-0 ml-2"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

         
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
           
              <div>
                <label
                  className="block text-sm text-gray-600 mb-2"
                  style={{
                    ...FONTS.card_Descripription,
                    color: COLORS.grey,
                  }}
                >
                  Broadcast Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-gray-100 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-gray-300"
                  style={{ ...FONTS.headers_description, color: COLORS.grey }}
                  placeholder="System Maintenance Notice"
                />
              </div>

           
              <div>
                <label
                  className="block text-sm text-gray-600 mb-2"
                  style={{
                    ...FONTS.card_Descripription,
                    color: COLORS.grey,
                  }}
                >
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-gray-100 text-gray-500 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-gray-300 resize-none"
                  placeholder="Enter your Message"
                />
              </div>

             
              <div>
                <label className="block text-sm text-gray-600 mb-2">Type</label>
                <div className="relative">
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-gray-100 text-gray-500 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-gray-300 appearance-none cursor-pointer"
                    style={{ ...FONTS.headers_description, color: COLORS.grey }}
                  >
                    <option value="">Select Type</option>
                    <option value="announcement">Announcement</option>
                    <option value="alert">Alert</option>
                    <option value="system">System</option>
                  </select>
                  <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>

         
              <div>
                <label
                  className="block text-sm text-gray-600 mb-2"
                  style={{
                    ...FONTS.card_Descripription,
                    color: COLORS.grey,
                  }}
                >
                  Target Audience
                </label>
                <div className="relative">
                  <select
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-gray-100 text-gray-500 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-gray-300 appearance-none cursor-pointer"
                    style={{ ...FONTS.headers_description, color: COLORS.grey }}
                  >
                    <option value="">Select Audience</option>
                    <option value="all">All Users</option>
                    <option value="hr">HR Admin</option>
                    <option value="managers">Managers</option>
                  </select>
                  <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>

           
              <div>
                <label
                  className="block text-sm text-gray-600 mb-2"
                  style={{
                    ...FONTS.card_Descripription,
                    color: COLORS.grey,
                  }}
                >
                  Schedule
                </label>
                <div className="relative">
                  <select
                    value={schedule}
                    onChange={(e) => setSchedule(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-gray-100 text-gray-500 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-gray-300 appearance-none cursor-pointer"
                    style={{ ...FONTS.headers_description, color: COLORS.grey }}
                  >
                    <option value="">Send Now</option>
                    <option value="schedule">Schedule for Later</option>
                  </select>
                  <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>
            </div>

        
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 p-4 sm:p-6 border-t border-gray-200">
              <button
                onClick={closeModal}
                className="px-6 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg transition-colors w-full sm:w-auto order-2 sm:order-1"
              >
                Cancel
              </button>
              <button
                onClick={handleSendBroadcast}
                className="flex items-center justify-center gap-2 px-6 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors w-full sm:w-auto order-1 sm:order-2"
              >
                <Send className="w-4 h-4" />
                Send Broadcast
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BroadcastMessagesUI;
