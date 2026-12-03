import { Check, Save } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

export default function StorageConfiguration() {
    return (
        <div className="w-full bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800" style={{ ...FONTS.card_headers, color: COLORS.grey }}>Storage Configuration</h2>
            <p className="text-sm text-gray-500 mt-1" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
                Configure cloud storage for files and documents
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                {/* Storage Provider */}
                <div className="flex flex-col gap-2">
                    <span className="text-sm text-gray-700" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>Storage Provider</span>
                    <input
                        type="text"
                        placeholder="AWS S3"
                        className=" rounded-lg px-3 py-2 text-sm outline-none bg-gray-100" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
                    />
                </div>

                {/* Bucket Name */}
                <div className="flex flex-col gap-2">
                    <span className="text-sm text-gray-700" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>Bucket Name</span>
                    <input
                        type="text"
                        placeholder="hrmstech-hrms-storage"
                        className=" rounded-lg px-3 py-2 text-sm outline-none bg-gray-100" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
                    />
                </div>

                {/* Region */}
                <div className="flex flex-col gap-2">
                    <span className="text-sm text-gray-700" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>Region</span>
                    <input
                        type="text"
                        placeholder="us-east-1"
                        className=" rounded-lg px-3 py-2 text-sm outline-none bg-gray-100" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
                    />
                </div>

                {/* CDN URL */}
                <div className="flex flex-col gap-2">
                    <span className="text-sm text-gray-700" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>CDN URL</span>
                    <input
                        type="text"
                        placeholder="https://cdn.hrmstech.com"
                        className=" rounded-lg px-3 py-2 text-sm outline-none bg-gray-100" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
                    />
                </div>

                {/* Access Key ID */}
                <div className="flex flex-col gap-2">
                    <span className="text-sm text-gray-700" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>Access Key ID</span>
                    <input
                        type="text"
                        placeholder="AKIA......................."
                        className=" rounded-lg px-3 py-2 text-sm outline-none bg-gray-100" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
                    />
                </div>

                {/* Secret Access Key */}
                <div className="flex flex-col gap-2">
                    <span className="text-sm text-gray-700" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>Secret Access Key</span>
                    <input
                        type="password"
                        placeholder="..............................."
                        className=" rounded-lg px-3 py-2 text-sm outline-none bg-gray-100" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
                    />
                </div>

                {/* Max File Size */}
                <div className="flex flex-col gap-2">
                    <span className="text-sm text-gray-700" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>Max File Size</span>
                    <input
                        type="text"
                        placeholder="50MB"
                        className=" rounded-lg px-3 py-2 text-sm outline-none bg-gray-100" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
                    />
                </div>

                {/* Allowed File Types */}
                <div className="flex flex-col gap-2">
                    <span className="text-sm text-gray-700" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>Allowed File Types</span>
                    <input
                        type="text"
                        placeholder="pdf, doc, docx, xls, xlsx, jpg, png"
                        className=" rounded-lg px-3 py-2 text-sm outline-none bg-gray-100" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
                    />
                </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-col md:flex-row items-start md:items-center gap-3">
                <button className="flex items-center gap-2 bg-gray-800 text-white text-sm px-4 py-2 rounded-md hover:bg-gray-700 transition cursor-pointer" style={{ ...FONTS.button_Text }}>
                    <Save className="w-4 h-4" />

                    Save Storage Settings
                </button>

                <button className="flex items-center gap-2 shadow-sm text-gray-700 text-sm px-4 py-2 rounded-md hover:bg-gray-50 transition cursor-pointer" style={{ ...FONTS.button_Text }}>
                    <Check className="w-4 h-4 text-gray-700" />
                    Test Connection
                </button>
            </div>
        </div>
    );
}
