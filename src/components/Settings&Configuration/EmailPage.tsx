import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import saveIcon from "../../assets/settings&configuration/Icon (24).png";
import mailIcon from "../../assets/settings&configuration/Icon (25).png";
import { COLORS, FONTS } from "../../constant";

export default function EmailPage() {
  const [showPassword, setShowPassword] = useState(false);

  const [smtpForm, setSmtpForm] = useState({
    smtpHost: "smtp.gmail.com",
    smtpPort: "876",
    username: "support@hrmstech.com",
    password: "********",
    fromEmail: "noreply@hrmstech.com",
    fromName: "HRMS Platform",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSmtpForm({ ...smtpForm, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Header */}
      <h2 className="text-[16px] font-semibold mb-1 text-gray-700" style={{ ...FONTS.card_headers, color: COLORS.grey }}>
        SMTP Configuration
      </h2>
      <p className="text-sm text-gray-500 mb-6" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
        Configure email server for sending platform notifications
      </p>

      {/* Form fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">

        <label className="flex flex-col gap-1 text-sm" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
          SMTP Host
          <input
            type="text"
            name="smtpHost"
            value={smtpForm.smtpHost}
            onChange={handleChange}
            className="rounded-md px-3 py-2 bg-gray-100 shadow-sm outline-none focus:ring"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
          SMTP Port
          <input
            type="number"
            name="smtpPort"
            value={smtpForm.smtpPort}
            onChange={handleChange}
            className="rounded-md px-3 py-2 bg-gray-100 shadow-sm outline-none focus:ring"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
          User Name
          <input
            type="email"
            name="username"
            value={smtpForm.username}
            onChange={handleChange}
            className="rounded-md px-3 py-2 bg-gray-100 shadow-sm outline-none focus:ring" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
          />
        </label>

        <label className="flex flex-col gap-1 text-sm relative" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
          Password
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={smtpForm.password}
            onChange={handleChange}
            className="rounded-md px-3 py-2 bg-gray-100 shadow-sm outline-none focus:ring pr-10"
            style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 bottom-2 text-gray-500"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </label>

        <label className="flex flex-col gap-1 text-sm" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
          From Email
          <input
            type="email"
            name="fromEmail"
            value={smtpForm.fromEmail}
            onChange={handleChange}
            className="rounded-md px-3 py-2 bg-gray-100 shadow-sm outline-none focus:ring"
            style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
          />
        </label>

        <label className="flex flex-col gap-1 text-sm" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
          From Name
          <input
            type="text"
            name="fromName"
            value={smtpForm.fromName}
            onChange={handleChange}
            className="rounded-md px-3 py-2 bg-gray-100 shadow-sm outline-none focus:ring"
            style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
          />
        </label>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-4">
        <button className="flex items-center gap-2 bg-black hover:bg-[#2c2c2c] text-white px-5 py-2 rounded-md text-sm transition cursor-pointer" style={{ ...FONTS.button_Text }}>
          <img src={saveIcon} alt="save" className="w-5 h-5" />
          Save SMTP Settings
        </button>

        <button className="flex items-center gap-2 shadow-sm px-5 py-2 rounded-md text-sm hover:bg-gray-100 transition cursor-pointer" style={{ ...FONTS.button_Text }}>
          <img src={mailIcon} alt="send" className="w-5 h-5" />
          Send Test Email
        </button>
      </div>
    </div>
  );
}
