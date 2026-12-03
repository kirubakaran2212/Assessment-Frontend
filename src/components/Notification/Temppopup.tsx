import React, { useState } from "react";
import { COLORS, FONTS } from "../../constant";
import { X } from "lucide-react";

interface TemppopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (templateData: any) => void;
}

const Temppopup: React.FC<TemppopupProps> = ({ isOpen, onClose, onSubmit }) => {
  const [templateName, setTemplateName] = useState("");
  const [channel, setChannel] = useState("");
  const [category, setCategory] = useState("");
  const [subject, setSubject] = useState("");
  const [messageContent, setMessageContent] = useState("");

  const channels = ["Email", "SMS", "In-App Notification"];

  const categories = [
    "Onboarding",
    "Payment",
    "Engagement",
    "Leave Management",
    "Security",
    "Announcements",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      templateName,
      channel,
      category,
      subject,
      messageContent,
    });
  
    setTemplateName("");
    setChannel("");
    setCategory("");
    setSubject("");
    setMessageContent("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0  backdrop-blur-sm    bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
       
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-start">
          <div>
            <h1 className="text-xl font-semibold text-gray-800">
              Create Notification Template
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Design a new email, SMS, or in-app notification template
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-900 text-white hover:bg-gray-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

       
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
        
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Template Name
              </label>
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="e.g., Welcome Email"
                className="w-full px-3 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{ ...FONTS.headers_description, color: COLORS.grey }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Channel
              </label>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{ ...FONTS.headers_description, color: COLORS.grey }}
              >
                <option value="">Select channel</option>
                {channels.map((channelOption) => (
                  <option key={channelOption} value={channelOption}>
                    {channelOption}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 bg-gray-100 rounded-lg  "
              style={{ ...FONTS.headers_description, color: COLORS.grey }}
            >
              <option value="">Select category</option>
              {categories.map((categoryOption) => (
                <option key={categoryOption} value={categoryOption}>
                  {categoryOption}
                </option>
              ))}
            </select>
          </div>

      
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">
              Subject (Email only)
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Welcome to {{company_name}}"
              className="w-full px-3 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              style={{ ...FONTS.headers_description, color: COLORS.grey }}
            />
          </div>

    
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">
              Message Content
            </label>
            <textarea
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              placeholder="Use {{variable_name}} for dynamic content"
              rows={6}
              className="w-full px-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              style={{ ...FONTS.headers_description, color: COLORS.grey }}
            />
          </div>

    
          <div className="flex justify-end space-x-3 pt-4 ">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Create Template
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Temppopup;
