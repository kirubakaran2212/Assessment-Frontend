
import { useState } from "react";
import downimg from "../../assets/Icon.png";
import refresh from "../../assets/HRM - 06-10-2025-page-1.png";
import vector from "../../assets/Vector.png";
import TickIcon from "../../assets/HRM - Tick Icon.png";
import graph from "../../assets/converted_file.png";
import redbox from "../../assets/converted_file (1).png";
import greeenbox from "../../assets/converted_file (2).png";
import Backup_Histroy from "../../components/Data_Backup_Management/Backup_Histroy";
import RetentionPolicies from "../../components/Data_Backup_Management/RetentionPolicies";
import Schedule from "../../components/Data_Backup_Management/Schedule";
import { COLORS, FONTS } from "../../constant";


const Data_Backup = () => {
  const [switchPage, setSwitchPage] = useState("trainingcalender")
  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen font-sans">
      <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
        <div>
          <h1 style={{ ...FONTS.chart_Header, color: COLORS.header_red }} className="text-xl font-semibold text-gray-900">
            Data & backup Management
          </h1>
          <p style={{ ...FONTS.headers_description, color: COLORS.grey }} className="text-sm text-gray-500 mt-2">
            Automated Backup Recovery And Data Retention Policies
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <button style={{ ...((FONTS as any).DataBackup_button || {}), color: COLORS.grey }} className="px-4 py-2 bg-white rounded-lg shadow-sm flex items-center gap-2 text-gray-700">
            <img className="w-5 h-5" src={refresh} />
            Refresh Status
          </button>

          <button style={{ ...((FONTS as any).DataBackup_button || {}), color: COLORS.grey }} className="px-4 py-2 bg-white rounded-lg shadow-sm flex items-center gap-2 text-gray-700">
            <img className="w-5 h-5" style={{ width: 25, height: 20 }} src={downimg} />
            Export Logs
          </button>

          <button style={{ ...((FONTS as any).DataBackup_button || {}) }} className="px-2 py-2 bg-[#1D1D25] text-white rounded-lg shadow-md flex items-center gap-2">
            <img src={vector} style={{ width: 20, height: 20 }} className="ml-2" />
            Run Backup Now
          </button>
        </div>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Total Storage",
            value: "2.4TB",
            sub: "1.8TB  used",
            icon: TickIcon,
          },
          {
            label: "Total Backup",
            value: "1247",
            sub: "3 Active Jobes",
            icon: graph,
          },
          {
            label: "Success Rate",
            value: "99.2%",
            sub: "Above Target",
            icon: redbox,
          },
          {
            label: "Last Backup",
            value: "2 Hours",
            sub: "Next Tomorrow 02.00 AM",
            icon: greeenbox,
          },

        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white p-3 rounded-2xl shadow-sm flex flex-col gap-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                <img src={stat.icon} alt={stat.label} className="w-10 h-10" />
              </div>
              <p
                className="text-sm font-medium text-gray-700"
                style={{ ...((FONTS as any).DataBackup_card || {}), color: COLORS.grey }}
              >
                {stat.label}
              </p>
            </div>
            <div className="flex justify-between items-center">
              <p
                className="text-2xl font-bold text-gray-900 "
                style={{ ...FONTS.Large_card_Button_text, color: COLORS.grey }}
              >
                {stat.value}
              </p>
              <p
                className="text-xs text-gray-400 py-1 ml-4"
                style={{ ...FONTS.card_subDescripription, color: COLORS.grey }}              >
                {stat.sub}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div
        className="flex flex-wrap gap-3 mb-6 text-sm  "
      >
        <button
          style={{ ...((FONTS as any).DataBackup_tab || {}) }}
          onClick={() => setSwitchPage("trainingcalender")}
          className={`px-4 py-2 rounded-lg transition cursor-pointer
     ${switchPage === "trainingcalender"
              ? "bg-[#1D1D25] text-white shadow"
              : "bg-[#4C4C4C0D] shadow"
            }`}
        >
          Backup History
        </button>

        <button
          style={{ ...((FONTS as any).DataBackup_tab || {}) }}
          onClick={() => setSwitchPage("nominations")}
          className={`px-4 py-2 rounded-lg transition cursor-pointer
     ${switchPage === "nominations"
              ? "bg-[#1D1D25] text-white shadow"
              : "bg-[#4C4C4C0D] shadow"
            }`}
        >
          Schedules
        </button>

        <button
          style={{ ...((FONTS as any).DataBackup_tab || {}) }}
          onClick={() => setSwitchPage("attendance")}
          className={`px-4 py-2 rounded-lg transition cursor-pointer
     ${switchPage === "attendance"
              ? "bg-[#1D1D25] text-white shadow"
              : "bg-[#4C4C4C0D] shadow"
            }`}
        >
          Retention Policies
        </button>

        <button
          style={{ ...((FONTS as any).DataBackup_tab || {}) }}
          onClick={() => setSwitchPage("certificate")}
          className={`px-4 py-2 rounded-lg transition cursor-pointer
     ${switchPage === "certificate"
              ? "bg-[#1D1D25] text-white shadow"
              : "bg-[#4C4C4C0D] shadow"
            }`}
        >
          Storage Analytics
        </button>
      </div>

      {switchPage == "trainingcalender" && <Backup_Histroy />}
      {switchPage == "nominations" && <Schedule />}
      {switchPage == "attendance" && <RetentionPolicies />}
      {/* {switchPage == "certificate" && <CertificatePage />} */}

    </div>
  )
}

export default Data_Backup