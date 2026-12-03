import React, { useState } from "react";
import { X, Calendar } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

interface ScheduleProps {
  isOpen: boolean;
  onClose: () => void;
}

const ScheduleForm: React.FC<ScheduleProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    title: "Database Optimization",
    description: "Describe the maintenance activity",
    startDateTime: "",
    endDateTime: "",
    priority: "Select Priority",
    impactDescription: "Brief services interruptions possible",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log("Form Submitted:", formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      style={{ color: COLORS.grey }}
    >
      <div className="bg-white w-full max-w-xl  rounded-xl shadow-2xl relative">

        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-6 h-6 cursor-pointer rounded-full bg-gray-900 hover:bg-gray-800 flex items-center justify-center text-white transition-colors"
          >
            <X size={18} />
          </button>

          <h2 className="text-xl font-semibold" style={{ ...FONTS.headers }}>
            Schedule Maintenance Window
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Plan a system maintenance activity
          </p>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">

          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-300 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:border-transparent"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2.5 border border-gray-300 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:border-transparent resize-none"
            />
          </div>

          {/* Date Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Start Date & Time
              </label>
              <input
                type="datetime-local"
                name="startDateTime"
                value={formData.startDateTime}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                End Date & Time
              </label>
              <input
                type="datetime-local"
                name="endDateTime"
                value={formData.endDateTime}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:border-transparent"
              />
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium mb-2">Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-300 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:border-transparent"
            >
              <option>Select Priority</option>
              <option>Low Priority</option>
              <option>Medium Priority</option>
              <option>High Priority</option>
            </select>
          </div>

          {/* Impact Description */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Impact Description
            </label>
            <textarea
              name="impactDescription"
              value={formData.impactDescription}
              onChange={handleChange}
              rows={2}
              className="w-full px-4 py-2.5 border border-gray-300 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:border-transparent resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2.5 cursor-pointer bg-white border border-gray-300 rounded-lg text-sm font-medium shadow-[0px_0px_15px_0px_#0000001A] transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 cursor-pointer rounded-lg text-sm font-medium text-white flex items-center gap-2 transition-colors"
            style={{ background: COLORS.button_black }}
          >
            <Calendar size={18} />
            Schedule Maintenance
          </button>
        </div>

      </div>
    </div>
  );
};

export default ScheduleForm;
