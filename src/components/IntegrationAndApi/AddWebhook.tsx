import React, { useState } from "react";
import { X } from "lucide-react";
import { COLORS, FONTS } from "../../constant";

const AddWebhook: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [webhookName, setWebhookName] = useState("");
    const [organization, setOrganization] = useState("");
    const [webhookUrl, setWebhookUrl] = useState("");

    const eventList = [
        "employee.created",
        "employee.updated",
        "employee.deleted",
        "attendance.checkin",
        "attendance.checkout",
        "leave.applied",
        "leave.approved",
        "leave.rejected",
        "payroll.processed",
        "payroll.approved",
    ];

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8 space-y-6 relative
                      max-h-[90vh] overflow-y-auto">

                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Add Webhook</h2>
                    <button onClick={onClose} className="hover:bg-gray-100 p-1 rounded-full">
                        <X size={22} />
                    </button>
                </div>

                <p className="text-sm text-gray-600 -mt-4">
                    Configure a new webhook endpoint for event notifications
                </p>

            
                <div className="space-y-1">
                    <label className="text-sm font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Webhook Name</label>
                    <input
                        type="text"
                        value={webhookName}
                        onChange={(e) => setWebhookName(e.target.value)}
                        placeholder="Employee events"
                        className="w-full border rounded-lg px-4 py-3 bg-gray-50 outline-none focus:ring-2 focus:ring-gray-300"
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-sm font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Organization</label>
                    <select
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className="w-full border rounded-lg px-4 py-3 bg-gray-50 text-gray-500 outline-none focus:ring-2 focus:ring-gray-300"
                    >
                        <option>Select Organization</option>
                        <option>Acme Corporation</option>
                        <option>Tech Start Inc</option>
                        <option>Global Solutions</option>
                    </select>
                </div>

                <div className="space-y-1">
                    <label className="text-sm font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Webhook URI</label>
                    <input
                        type="text"
                        value={webhookUrl}
                        onChange={(e) => setWebhookUrl(e.target.value)}
                        placeholder="https://api.example.com/webhooks/hrms"
                        className="w-full border rounded-lg px-4 py-3 bg-gray-50 outline-none focus:ring-2 focus:ring-gray-300"
                    />
                </div>

             
                <div className="space-y-2">
                    <label className="text-sm font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Events to Subscribe</label>
                    <div className="grid grid-cols-2 gap-x-10 gap-y-2 bg-gray-50 px-4 py-4 rounded-lg">
                        {eventList.map((event) => (
                            <p key={event} className="text-sm text-gray-800">{event}</p>
                        ))}
                    </div>
                </div>

               
                <div className="space-y-1">
                    <label className="text-sm font-medium" style={{...FONTS.Table_Body, color:COLORS.light_gray_text}}>Retry Policy</label>
                    <select className="w-full border rounded-lg px-4 py-3 bg-gray-50 text-gray-500 outline-none focus:ring-2 focus:ring-gray-300">
                        <option>Exponential (1,2,4,8,16 min)</option>
                    </select>
                </div>

                <div className="flex justify-end gap-3 pt-4 bg-white">
                    <button
                        onClick={onClose}
                        className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
                        style={{...FONTS.button_Text, color:COLORS.light_gray_text}}
                    >
                        Cancel
                    </button>
                    <button className="px-6 py-3 rounded-lg bg-black text-white"
                    style={{...FONTS.button_Text, color:COLORS.light_gray_text}}
                    >
                        Create Webhook
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddWebhook;
