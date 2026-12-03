import React, { useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { COLORS, FONTS } from "../../constant";
import addIcon from "../../assets/system_maintenance/Icon (4).png";
import ScheduleForm from './ScheduleForm';

const data = [
  {
    title: "Database Optimization",
    subtitle: "Scheduled database index rebuilding and optimization",
    status: "Upcoming",
    priority: "Low Quality",
    scheduledStart: "2024-11-15 22:00:00",
    scheduledEnd: "2024-11-16 02:00:00",
    duration: "4 Hours",
    userNotification: "Disabled",
    impact: "No user impact-background operation",
  },
  {
    title: "Security Patch Deployment",
    subtitle: "Critical security updates for platform infrastructure",
    status: "Upcoming",
    priority: "High Priority",
    scheduledStart: "2024-11-15 22:00:00",
    scheduledEnd: "2024-11-16 02:00:00",
    duration: "2 Hours",
    userNotification: "Enabled",
    impact: "Platform will be unavailable",
  },
  {
    title: "Server Migration",
    subtitle: "Migrating to upgraded server infrastructure",
    status: "Upcoming",
    priority: "Medium Priority",
    scheduledStart: "2024-11-15 22:00:00",
    scheduledEnd: "2024-11-16 02:00:00",
    duration: "6 Hours",
    userNotification: "Enabled",
    impact: "Brief interruptions possible",
  },
];

const MaintenanceWindows = () => {
  const [isAddOpen, setIsAddOpen] = useState(false);

  const getPriorityColor = (priority: any) => {
    if (priority === "High Priority") return "bg-[#9F0712]";
    if (priority === "Medium Priority") return "bg-[#F59E0B]";
    return "bg-[#FFEB3B] text-gray-800";
  };

  return (
    <div
      className="w-full shadow-[0px_0px_15px_0px_#0000001A] rounded-md p-4 sm:p-5"
      style={{ color: COLORS.grey }}
    >

      {/* Header - responsive */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-0 mb-5">
        <div>
          <p style={{ ...FONTS.card_headers }}>Scheduled Maintenance</p>
          <p style={{ ...FONTS.card_subDescripription }}>
            Plan And Track System Maintenance Windows
          </p>
        </div>

        {/* Button Responsive */}
        <div className="flex ml-auto gap-3 sm:gap-5">
          <button
            className="p-3 cursor-pointer h-10 py-2 flex rounded-lg w-full sm:w-auto"
            style={{ background: COLORS.button_black, color: COLORS.white }}
            onClick={() => setIsAddOpen(true)}
          >
            <img src={addIcon} alt="" className="mr-2 mt-0.5 h-5 w-5" />
            Schedule Maintenance
          </button>
        </div>
      </div>

      {/* Cards */}
      {data.map((item, i) => (
        <div
          key={i}
          className="w-full bg-white rounded-md shadow-[0px_0px_15px_0px_#0000001A] 
          p-4 sm:p-6 mb-6"
        >

          {/* Header Row */}
          <div className="flex justify-between items-start flex-col sm:flex-row">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p
                  className="font-semibold text-[16px]"
                  style={{ ...FONTS.card_header2 }}
                >
                  {item.title}
                </p>

                <span className="px-3 py-[4px] text-xs text-white rounded-lg font-medium bg-[#193CB8]">
                  {item.status}
                </span>

                <span
                  className={`px-4 py-[4px] text-xs text-white rounded-lg font-medium ${getPriorityColor(
                    item.priority
                  )}`}
                >
                  {item.priority}
                </span>
              </div>

              {item.subtitle && (
                <p className="text-sm mt-2 leading-5">{item.subtitle}</p>
              )}
            </div>

            <button className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer mt-3 sm:mt-0">
              <BsThreeDotsVertical size={20} />
            </button>
          </div>

          <div className="w-full bg-gray-200 mt-4 mb-4"></div>

    
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b pb-5 border-gray-200 gap-6">

            <div>
              <p style={{ ...FONTS.card_subDescripription }}>Scheduled Start</p>
              <p className="font-medium break-words" style={{ ...FONTS.card_Values }}>
                {item.scheduledStart}
              </p>
            </div>

            <div>
              <p style={{ ...FONTS.card_subDescripription }}>Scheduled End</p>
              <p className="font-medium break-words" style={{ ...FONTS.card_Values }}>
                {item.scheduledEnd}
              </p>
            </div>

            <div>
              <p style={{ ...FONTS.card_subDescripription }}>Duration</p>
              <p className="font-medium" style={{ ...FONTS.card_Values }}>
                {item.duration}
              </p>
            </div>

            <div>
              <p style={{ ...FONTS.card_subDescripription }}>User Notification</p>
              <p className="font-medium" style={{ ...FONTS.card_Values }}>
                {item.userNotification}
              </p>
            </div>
          </div>

          {/* Impact Section */}
          <div className="mt-5">
            <p className="mb-1" style={{ ...FONTS.description_title }}>
              Impact
            </p>
            <p className="text-sm leading-5">{item.impact}</p>
          </div>
        </div>
      ))}

      <ScheduleForm isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
    </div>
  );
};

export default MaintenanceWindows;
