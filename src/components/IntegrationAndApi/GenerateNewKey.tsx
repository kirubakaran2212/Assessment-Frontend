import React from "react";
import { X, ChevronDown } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const GenerateNewKey: React.FC<Props> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">

            <div className="bg-white rounded-xl w-[600px] max-w-[90%] max-h-[90vh] overflow-y-auto p-8 relative shadow-xl">

                <button className="absolute right-4 top-4 p-1" onClick={onClose}>
                    <X className="w-6 h-6" />
                </button>

                <h2 className="text-xl font-semibold mb-1" style={{...FONTS.card_headers, color:COLORS.light_gray_text}}>Generate New API Key</h2>
                <p className="text-sm mb-6" style={{...FONTS.card_subDescripription, color:COLORS.light_gray_text}}>
                    Create a new API key for organization integration
                </p>

             
                <label className="text-sm " style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Key Name</label>
                <input
                    placeholder="Production API Key"
                    className="w-full mt-1 mb-4 p-3 rounded-lg bg-gray-100 outline-none"
                />

              
                <label className="text-sm " style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Organization</label>
                <button className="w-full mt-1 mb-4 p-3 rounded-lg bg-gray-100 flex justify-between items-center">
                    Select Organization
                    <ChevronDown className="w-4" />
                </button>

             
                <label className="text-sm " style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Key Type</label>
                <button className="w-full mt-1 mb-4 p-3 rounded-lg bg-gray-100 flex justify-between items-center">
                    Live (Full Access)
                    <ChevronDown className="w-4" />
                </button>

               
                <label className="text-sm " style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Permissions</label>
                <div className="flex flex-col gap-2 bg-gray-100 p-4 rounded-lg mb-4 text-sm">
                    <span>Read Access</span>
                    <span>Write Access</span>
                    <span>Delete Access</span>
                </div>

                <label className="text-sm " style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Rate Limit (Requests/hour)</label>
                <button className="w-full mt-1 mb-4 p-3 rounded-lg bg-gray-100 flex justify-between items-center">
                    5,000
                    <ChevronDown className="w-4" />
                </button>

                <label className="text-sm " style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>IP Whitelist (Optional)</label>
                <input
                    placeholder="192.168.1.0/24  10.0.0.0/8"
                    className="w-full mt-1 mb-6 p-3 rounded-lg bg-gray-100 outline-none"
                />

                <div className="flex justify-end gap-3  bottom-0 bg-white py-2">
                    <button
                        className="px-4 py-2 rounded-lg border text-sm"
                        onClick={onClose}
                        style={{...FONTS.button_Text, color:COLORS.light_gray_text}}
                    >
                        Cancel
                    </button>
                    <button className="px-4 py-2 rounded-lg bg-black text-white text-sm"
                    style={{...FONTS.button_Text, color:COLORS.light_gray_text}}
                    >
                        Create API Key
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GenerateNewKey;
