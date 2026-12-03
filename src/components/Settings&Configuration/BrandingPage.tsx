import { useState } from "react";
import { Upload } from "lucide-react";
import { COLORS, FONTS } from "../../constant";
import payicon from "../../assets/settings&configuration/Icon (24).png";


export default function PaymentBranding() {
    const [primaryColor, setPrimaryColor] = useState("#2563EB");
    const [secondaryColor, setSecondaryColor] = useState("#10B981");
    const [accentColor, setAccentColor] = useState("#F59E0B");

    return (
        <div className="w-full bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800" style={{ ...FONTS.card_headers, color: COLORS.grey }}>Payment Branding</h2>
            <p className="text-sm text-gray-500 mt-1" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
                Customize platform appearance and branding
            </p>

            {/* Color Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                {[{ label: "Primary Color", state: primaryColor, set: setPrimaryColor },
                { label: "Secondary Color", state: secondaryColor, set: setSecondaryColor },
                { label: "Accent Color", state: accentColor, set: setAccentColor }].map(
                    (c) => (
                        <div key={c.label} className="flex flex-col gap-2">
                            <span className="text-sm text-gray-700" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>{c.label}</span>
                            <div className="flex items-center gap-3 rounded-lg px-3 py-2 bg-gray-100">
                                <div
                                    className="w-8 h-8 rounded"
                                    style={{ backgroundColor: c.state }}
                                />
                                <input
                                    type="text"
                                    className="flex-1 outline-none text-sm"
                                    value={c.state}
                                    onChange={(e) => c.set(e.target.value)}
                                />
                            </div>
                        </div>
                    )
                )}
            </div>

            {/* URL Inputs */}
            <div className="flex flex-col gap-5 mt-8">
                {[
                    { label: "Platform Logo URL", placeholder: "https://cdn.hrmstech.com/logo.png" },
                    { label: "Favicon URL", placeholder: "https://cdn.hrmstech.com/favicon.ico" },
                    { label: "Login Banner URL", placeholder: "https://cdn.hrmstech.com/login.banner.jpg" },
                ].map((item) => (
                    <div key={item.label} className="flex flex-col gap-2">
                        <span className="text-sm text-gray-700" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>{item.label}</span>
                        <div className="flex items-center rounded-lg px-3 py-2 gap-3">
                            <input
                                type="text"
                                defaultValue={item.placeholder}
                                className="flex-1 outline-none text-sm bg-gray-100 py-2" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
                            />
                            <Upload className="w-6 h-6 text-gray-500 cursor-pointer bg-gray-200" />
                        </div>
                    </div>
                ))}
            </div>

            <button

                className="mt-7 flex items-center gap-2 bg-gray-800 text-white text-sm px-4 py-2 rounded-md hover:bg-gray-700 transition cursor-pointer"
                style={{ ...FONTS.button_Text }}

            >
                <img src={payicon} className="w-5 h-5 object-contain" alt="save" />
                Save Branding Settings
            </button>
        </div>
    );
}
