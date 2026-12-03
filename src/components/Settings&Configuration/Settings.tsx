import { useState } from "react";
import { RotateCw } from "lucide-react";
import platimg from "../../assets/settings&configuration/Icon (24).png";
import { COLORS, FONTS } from "../../constant";
import EmailPage from "./EmailPage";
import SmsPage from "./SmsPage";
import PaymentPage from "./PaymentPage";
import BrandingPage from "./BrandingPage";
import StoragePage from "./StoragePage";
import SystemPage from "./SystemPage";


export default function SystemSettings() {

  const [activeTab, setActiveTab] = useState("platform");

  const [form, setForm] = useState({
    platformName: "Enterprise HRMS Platform",
    platformUrl: "https://hrms.hrmstech.com",
    supportEmail: "support@hrmstech.com",
    timeZone: "UTC",
    dateFormat: "YYYY-MM-DD",
    language: "English",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full p-6 md:p-8 bg-[#fafafa] min-h-screen">
      {/* Top Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1
            className="text-[20px] md:text-[22px] font-semibold mb-1"
style={{...FONTS.chart_Header,color:COLORS.header_red}}          >
            System Settings & Configuration
          </h1>
          <p
            className="text-sm text-gray-500 mb-2"
style={{...FONTS.card_sub,color:COLORS.grey}}          >
            Platform–wide system parameters and integrations
          </p>
        </div>

        <button
          className="flex items-center gap-2 shadow-sm text-sm px-2 py-2 rounded-md hover:bg-gray-100 transition cursor-pointer"
          style={{...FONTS.chart_legend,color:COLORS.grey}}
        >
          <RotateCw size={16} />
          Reset to Defaults
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-9 mb-6 ">
        {[
          { key: "platform", label: "Platform" },
          { key: "email", label: "Email (SMTP)" },
          { key: "sms", label: "SMS" },
          { key: "payment", label: "Payment" },
          { key: "branding", label: "Branding" },
          { key: "storage", label: "Storage" },
          { key: "system", label: "System" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-7 py-2 rounded-md text-sm shadow-sm transition cursor-pointer ${activeTab === tab.key
                ? "bg-black text-[#FFFFFF]"
                : "bg-gray-100 hover:bg-gray-200 text-[#4C4C4C]"
              }`}
            style={{ ...FONTS.card_headers1}}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* PLATFORM PAGE CONTENT */}
      {activeTab === "platform" && (
        <div className="bg-white rounded-lg shadow-sm  p-6">
          <h2
            className="text-[16px] font-medium mb-1"
            style={{ ...FONTS.card_headers, color: COLORS.grey }}
          >
            Platform Configuration
          </h2>
          <p
            className="text-sm"
            style={{ ...FONTS.headers_description, color: COLORS.grey }}
          >
            General Platform Settings and Preferences
          </p>

          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8"
            style={{ ...FONTS.headers_description, color: COLORS.grey }}
          >
            <label className="flex flex-col gap-1 text-sm">
              Platform Name
              <input
                type="text"
                name="platformName"
                value={form.platformName}
                onChange={handleChange}
                className="rounded-md px-3 py-2 outline-none focus:ring-1 shadow-sm bg-gray-100"
                style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Platform URL
              <input
                type="text"
                name="platformUrl"
                value={form.platformUrl}
                onChange={handleChange}
                className="rounded-md px-3 py-2 outline-none focus:ring-1 shadow-sm bg-gray-100"
                style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Support Email
              <input
                type="email"
                name="supportEmail"
                value={form.supportEmail}
                onChange={handleChange}
                className="rounded-md px-3 py-2 outline-none focus:ring-1 shadow-sm bg-gray-100"
                style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Time Zone
              <select
                name="timeZone"
                value={form.timeZone}
                onChange={handleChange}
                className="rounded-md px-3 py-2 outline-none focus:ring-1 shadow-sm bg-gray-100"
                style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
              >
                <option value="UTC">UTC</option>
                <option value="GMT">GMT</option>
                <option value="EST">EST</option>
                <option value="CST">CST</option>
                <option value="IST">IST</option>
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Date Format
              <input
                type="text"
                name="dateFormat"
                value={form.dateFormat}
                onChange={handleChange}
                className="rounded-md px-3 py-2 outline-none focus:ring-1 shadow-sm bg-gray-100"
                style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Default Language
              <select
                name="language"
                value={form.language}
                onChange={handleChange}
                className="rounded-md px-3 py-2 outline-none focus:ring-1 shadow-sm bg-gray-100"
                style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
              >
                <option>English</option>
                <option>Spanish</option>
                <option>Arabic</option>
                <option>French</option>
              </select>
            </label>
          </div>

          <button className="mt-8 flex items-center gap-2 bg-[#000] hover:bg-[#2c2c2c] text-white px-5 py-2 rounded-md text-sm transition cursor-pointer" style={{ ...FONTS.button_Text }}>
            <img
              src={platimg}
              alt="save"
              className="w-5 h-5 object-contain text-white"

            />
            Save Platform Settings
          </button>
        </div>
      )}

      {/* EMAIL PAGE CONTENT */}
      {activeTab === "email" && <EmailPage />}
      {activeTab === "sms" && <SmsPage />}
      {activeTab === "payment" && <PaymentPage />}
      {activeTab === "branding" && <BrandingPage />}
      {activeTab === "storage" && <StoragePage />}
      {activeTab === "system" && <SystemPage />}
    </div>
  );
}
