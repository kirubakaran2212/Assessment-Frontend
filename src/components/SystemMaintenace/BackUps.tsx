import React, { useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { COLORS, FONTS } from "../../constant";
import downloadIcon from "../../assets/system_maintenance/Icon (3).png";
import addIcon from "../../assets/system_maintenance/Icon (4).png";
import BackupModal from "./BackUpModal";

const data = [
  {
    title: "Full Backup",
    subtitle: "General Data Protection Regulation",
    status: "Completed",
    size: "125.4 GB",
    duration: "18 min 32 sec",
    started: "2025-11-10 02:00:00",
    organization: "247",
    location: "s3://backups/2025-11-10-full",
  },
  {
    title: "Incremental Backup",
    subtitle: "",
    status: "Completed",
    size: "8.7 GB",
    duration: "3 min 45 sec",
    started: "2025-11-10 14:00:00",
    organization: "247",
    location: "s3://backups/2025-11-10-inc",
  },
  {
    title: "Full Backup",
    subtitle: "",
    status: "Completed",
    size: "123.8 GB",
    duration: "17 min 58 sec",
    started: "2025-11-11 02:00:00",
    organization: "247",
    location: "s3://backups/2025-11-11-full",
  },
  {
    title: "Incremental Backup",
    subtitle: "",
    status: "Failed",
    size: "0 GB",
    duration: "0 min 0 sec",
    started: "2025-11-11 10:00:00",
    organization: "247",
    location: "s3://backups/2025-11-11-inc",
    error: "Error: Storage Connection Timeout",
  },
];

const BackUps = () => {
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <div
      className="w-full shadow-[0px_0px_15px_0px_#0000001A] rounded-md p-5"
      style={{ color: COLORS.grey }}
    >
  
      <div className="flex flex-col md:flex-row mb-5 gap-4">
        <div>
          <p style={{ ...FONTS.card_headers }}>Backup History</p>
          <p style={{ ...FONTS.card_subDescripription }}>
            Automated and manual backup operations
          </p>
        </div>

      
        <div className="flex flex-col sm:flex-row md:ml-auto gap-3">
          <button
            className="p-3 cursor-pointer h-10 flex items-center justify-center rounded-lg shadow-[0px_0px_15px_0px_#0000001A]"
            style={{ background: COLORS.white, color: COLORS.grey }}
          >
            <img
              src={downloadIcon}
              alt=""
              className="mr-2 mt-0.5 h-5 w-5"
            />
            Download Backup
          </button>

          <button
            className="p-3 cursor-pointer h-10 flex items-center justify-center rounded-lg"
            style={{ background: COLORS.button_black, color: COLORS.white }}
            onClick={() => setIsAddOpen(true)}
          >
            <img src={addIcon} alt="" className="mr-2 mt-0.5 h-5 w-5" />
            Run Backup Now
          </button>
        </div>
      </div>


      {data.map((item, i) => (
        <div
          key={i}
          className="w-full bg-white rounded-md shadow-[0px_0px_15px_0px_#0000001A] p-6 mb-6"
        >

          <div className="flex justify-between items-start">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="grid">
                  <p
                    className="font-semibold text-[16px]"
                    style={{ ...FONTS.card_header2 }}
                  >
                    {item.title}
                  </p>

                  {item.error && (
                    <p className="text-red-600 text-sm font-medium mt-1">
                      {item.error}
                    </p>
                  )}
                </div>

                <span
                  className={`px-3 py-[2px] text-xs text-white rounded-full font-medium ${
                    item.status === "Completed"
                      ? "bg-[#00A63E]"
                      : "bg-[#FF0004]"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              {item.subtitle && (
                <p className="text-sm mt-1">{item.subtitle}</p>
              )}
            </div>

            <button className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
              <BsThreeDotsVertical size={20} />
            </button>
          </div>

          <div className="w-full bg-gray-200 mt-4 mb-4 "></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border-b pb-5 border-gray-200 gap-6">
            <div>
              <p style={{ ...FONTS.card_subDescripription }}>Size</p>
              <p className="font-medium" style={{ ...FONTS.card_Values }}>
                {item.size}
              </p>
            </div>

            <div>
              <p style={{ ...FONTS.card_subDescripription }}>Duration</p>
              <p className="font-medium" style={{ ...FONTS.card_Values }}>
                {item.duration}
              </p>
            </div>

            <div>
              <p style={{ ...FONTS.card_subDescripription }}>Started</p>
              <p className="font-medium" style={{ ...FONTS.card_Values }}>
                {item.started}
              </p>
            </div>

            <div>
              <p style={{ ...FONTS.card_subDescripription }}>Organization</p>
              <p className="font-medium" style={{ ...FONTS.card_Values }}>
                {item.organization}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-1" style={{ ...FONTS.card_subDescripription }}>
              Storage Location
            </p>
            <p className="px-3 py-1 rounded-md bg-[#F4F4F4] inline-block text-sm text-gray-700 break-all">
              {item.location}
            </p>
          </div>
        </div>
      ))}

      <BackupModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
    </div>
  );
};

export default BackUps;
