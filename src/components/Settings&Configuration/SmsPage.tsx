import { useState } from "react";
import { Mail, Save } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

export default function SMSPage() {
  const [form, setForm] = useState({
    smsProvider: "Twilio",
    senderPhone: "9876543456",
    accountSID: "",
    authToken: "",
    enableSMS: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-[16px] font-medium mb-1" style={{ ...FONTS.card_headers, color: COLORS.grey }}>
        SMS Configuration
      </h2>
      <p className="text-sm mb-6" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
        Configure SMS gateway for sending notifications
      </p>

      {/* Input Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
        <label className="flex flex-col gap-1 text-sm">
          SMS Provider
          <input
            type="text"
            name="smsProvider"
            value={form.smsProvider}
            onChange={handleChange}
            className="rounded-md px-3 py-2 outline-none shadow-sm bg-gray-100"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Sender Phone Number
          <input
            type="text"
            name="senderPhone"
            value={form.senderPhone}
            onChange={handleChange}
            className="rounded-md px-3 py-2 outline-none shadow-sm bg-gray-100"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Account SID
          <input
            type="text"
            name="accountSID"
            value={form.accountSID}
            onChange={handleChange}
            className="rounded-md px-3 py-2 outline-none shadow-sm bg-gray-100"
            placeholder="AC................................"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Auth Token
          <input
            type="password"
            name="authToken"
            value={form.authToken}
            onChange={handleChange}
            className="rounded-md px-3 py-2 outline-none shadow-sm bg-gray-100"
            placeholder="********"
          />
        </label>
      </div>

      {/* Toggle SMS Notification */}
      <div className="flex items-center justify-between pt-4 mb-5">
        <div>
          <h3 className="text-sm font-medium mb-2" style={{ ...FONTS.button_Text }}>
            Enable SMS Notifications
          </h3>
          <p className="text-xs " style={{ ...FONTS.headers_description, color: COLORS.grey }}>
            Allow system to send SMS messages
          </p>
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={form.enableSMS}
            onChange={() => setForm({ ...form, enableSMS: !form.enableSMS })}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:bg-black transition-all">
            <span
              className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-5"
            />
          </div>
        </label>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-4 py-3">
        <button className="flex items-center gap-2 bg-black hover:bg-[#2c2c2c] text-white px-5 py-2 rounded-md text-sm transition cursor-pointer" style={{ ...FONTS.button_Text }}>
          <Save size={16} />
          Save SMS Settings
        </button>

        <button className="flex items-center gap-2 bg-white text-gray-700 px-5 py-2 rounded-md text-sm shadow-sm hover:bg-gray-50 transition cursor-pointer" style={{ ...FONTS.button_Text }}>
          <Mail size={16} />
          Send Test Email
        </button>
      </div>
    </div>
  );
}
