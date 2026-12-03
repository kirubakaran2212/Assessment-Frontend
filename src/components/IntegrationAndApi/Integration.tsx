import React, { useState } from "react";
import { Eye, Copy, MoreVertical, } from "lucide-react";

import GenerateNewKey from "./GenerateNewKey";
import Webhooks from "./Webhooks";
import IntegrationTab from "./IntegrationTab";
import ApiEndpoints from "./ApiEndpoints";
import ActivityLogs from "./ActivityLogs";

import intcard1 from "../../assets/Integration/intcard1.png"
import intcard2 from "../../assets/Integration/intcard2.png"
import intcard3 from "../../assets/Integration/intcard3.png"
import intcard4 from "../../assets/Integration/intcard4.png"
import Docs from "../../assets/Integration/docs.png"
import { COLORS, FONTS } from "../../constant";

interface ApiKeyItem {
    title: string;
    company: string;
    status: "Active" | "Inactive";
    live: boolean;
    key: string;
    created: string;
    lastUsed: string;
    requests: string;
    rateLimit: string;
    permissions: string[];
    ips?: string[];
}

const apiKeys: ApiKeyItem[] = [
    {
        title: "Production API Key",
        company: "Acme Corporation",
        status: "Active",
        live: true,
        key: "ak_live_8h39k2Hhm5****************",
        created: "2024-09-15",
        lastUsed: "2min ago",
        requests: "125,847",
        rateLimit: "5000/hours",
        permissions: ["Read", "Write", "Delete"],
        ips: ["192.168.10/24", "10.0.0.0/8"],
    },
    {
        title: "Development Key",
        company: "TechStart Inc",
        status: "Active",
        live: true,
        key: "ak_live_8h39k2Hhm5****************",
        created: "2024-09-01",
        lastUsed: "15min ago",
        requests: "45,892",
        rateLimit: "1000/hours",
        permissions: ["Read", "Write"],
    },
    {
        title: "Legacy Integration",
        company: "TechStart Inc",
        status: "Inactive",
        live: true,
        key: "ak_live_8h39k2Hhm5****************",
        created: "2024-09-01",
        lastUsed: "45 Days ago",
        requests: "892,450",
        rateLimit: "5000/hours",
        permissions: ["Read"],
        ips: ["203.0.113.0/24"],
    },
];

export default function APIManagementPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("API Keys");

    const tabs = [
        "API Keys",
        "Webhooks",
        "Integrations",
        "API Endpoints",
        "Activity Logs",
    ];

    return (
        <div className="p-6 w-full rounded-md">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-semibold" style={{ ...FONTS.chart_Header, color: COLORS.header_red }}>Integration & API Management</h2>
                    <p className="text-sm " style={{ ...FONTS.card_sub,color: COLORS.grey }}>
                        Manage API Keys, Webhooks, and Third-Party Integrations
                    </p>
                </div>

                <div className="flex gap-5">
                    <div style={{...FONTS.chart_legend,color:COLORS.grey}} className="shadow-sm px-4 py-1 rounded-lg text-sm flex items-center gap-2">
                        <img src={Docs} className="w-4 h-4"/>
                    <button  className=" ">
                        API Docs
                    </button>
                    </div>

                    <button
                        className="bg-black text-white px-4 py-1 rounded-lg text-xl flex items-center gap-2"
style={{...FONTS.chart_legend,color:COLORS.white}}                    >
                        <span className="text-xl" >＋</span> Generate API Key
                    </button>
                </div>


            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white shadow-sm rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-8">
                        <img src={intcard1} className="w-9 h-9 rounded-lg" />
                        <p className="text-sm font-medium" style={{...FONTS.icontitle,color:COLORS.gray}}>API Requests (24h)</p>
                    </div>
                    <div className="flex justify-between items-center">
                        <p className="text-3xl font-bold" style={{...FONTS.Large_card_Numbers,color:COLORS.primary_black}}>45.9K</p>
                        <p className="text-xs" style={{ ...FONTS.card_sub,color: COLORS.grey }}>+12% vs Yesterday</p>
                    </div>
                </div>

                <div className="bg-white shadow-sm rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-8">
                        <img src={intcard2} className="w-9 h-9 rounded-lg" />
                        <p className="text-sm font-medium" style={{...FONTS.icontitle,color:COLORS.gray}}>Success Rate</p>
                    </div>
                    <div className="flex justify-between items-center gap-3 ">
                        <p className="text-3xl font-bold" style={{ ...FONTS.Large_card_Numbers, color: COLORS.primary_black }}>99.7%</p>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-gray-600" style={{ width: "19.7%" }}></div>
                        </div>
                    </div>
                </div>


                <div className="bg-white shadow-sm rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-5">
                        <img src={intcard3} className="w-12 h-12 p-2 rounded-lg" />
                        <p className="text-sm font-medium" style={{ ...FONTS.icontitle, color: COLORS.gray }}>Avg Response Time</p>
                    </div>
                    <div className="flex justify-between items-center">
                        <p className="text-3xl font-bold" style={{ ...FONTS.Large_card_Numbers, color: COLORS.primary_black }}>145ms</p>
                        <p className="text-xs " style={{ ...FONTS.card_sub, color: COLORS.grey }}>Excellent Performance</p>
                    </div>
                </div>


                <div className="bg-white shadow-sm rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-5">
                        <img src={intcard4} className="w-12 h-12 p-2 rounded-lg" />
                        <p className="text-sm font-medium" style={{ ...FONTS.icontitle, color: COLORS.gray }}>Active API Keys</p>
                    </div>
                    <div className="flex justify-between items-center">
                        <p className="text-3xl font-bold" style={{ ...FONTS.Large_card_Numbers, color: COLORS.primary_black }}>247</p>
                        <p className="text-xs " style={{ ...FONTS.card_sub, color: COLORS.grey }}>89 Webhooks</p>
                    </div>
                </div>
            </div>


            <div className="w-full flex gap-5 mt-4 overflow-x-auto no-scrollbar">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-12 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${activeTab === tab
                            ? "bg-black text-white shadow-md"
                            : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                            }`} style={{ ...FONTS.card_headers1 }}
                    >
                        {tab}
                    </button>
                ))}


            </div>

            {activeTab === "API Keys" && (
                <>
                    <div className="shadow-sm mt-5">
                        <div className="mt-6 flex justify-between">
                            <div className="p-4">

                                <h2 className="text-lg font-semibold mb-1" style={{ ...FONTS.card_headers, color: COLORS.light_gray_text }}>API Keys</h2>
                                <p className="text-sm text-gray-500 mb-4" style={{ ...FONTS.card_subDescripription }}>
                                    Manage Organization API Keys And Permissions
                                </p>
                            </div>
                            <div>
                                {activeTab === "API Keys" && (
                                    <button
                                        className="bg-black text-white px-4 py-1 mt-5 m-2 rounded-lg text-sm flex items-center gap-2"
                                        onClick={() => setIsModalOpen(true)}
                                        style={{ ...FONTS.Table_Body }}
                                    >
                                        <span className="text-xl">＋</span> Generate New Key
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            {apiKeys.map((item, index) => (
                                <div key={index} className="bg-white rounded-xl p-5 shadow-sm m-3 flex flex-col gap-5">
                                    <div className="flex justify-between">
                                        <div className="flex gap-5">
                                            <div>
                                                <p className="font-semibold" style={{ ...FONTS.report_btn, color: COLORS.light_gray_text }}>{item.title}</p>
                                                <p className="text-sm" style={{ ...FONTS.headers_description, color: COLORS.light_gray_text }}>{item.company}</p>
                                            </div>

                                            <div>
                                                <div className="flex gap-2 mt-2">
                                                    <span className={`px-3 py-1 text-xs rounded-md ${item.status === "Active" ? "bg-green-500 text-white" : "bg-red-500 text-white"
                                                        }`}>
                                                        {item.status}
                                                    </span>
                                                    <span className="px-3 py-1 text-xs rounded-md bg-gray-200">Live</span>
                                                </div>
                                            </div>
                                        </div>

                                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="flex justify-between bg-gray-100 rounded-lg px-3 py-2">
                                        <p className="mt-1 text-sm">{item.key}</p>

                                        <div className="flex">
                                            <button className="p-2 hover:bg-gray-200 rounded-lg">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 hover:bg-gray-200 rounded-lg">
                                                <Copy className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                            
                                    <div className="flex justify-between gap-10 text-sm border-b border-gray-300 py-4 max-md:grid-cols-2">
                                        <div>
                                            <p className="text-gray-400" style={{ ...FONTS.card_subDescripription, color: COLORS.light_gray_text }}>Created</p>
                                            <p style={{ ...FONTS.Table_Body, color: COLORS.light_gray_text }}>{item.created}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400" style={{ ...FONTS.card_subDescripription, color: COLORS.light_gray_text }}>Last Used</p>
                                            <p style={{ ...FONTS.Table_Body, color: COLORS.light_gray_text }}>{item.lastUsed}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400" style={{ ...FONTS.card_subDescripription, color: COLORS.light_gray_text }}>Requests</p>
                                            <p style={{ ...FONTS.Table_Body, color: COLORS.light_gray_text }}>{item.requests}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400" style={{ ...FONTS.card_subDescripription, color: COLORS.light_gray_text }}>Rate Limit</p>
                                            <p style={{ ...FONTS.Table_Body, color: COLORS.light_gray_text }}>{item.rateLimit}</p>
                                        </div>
                                    </div>

                                    
                                    <div className="flex justify-between items-end max-md:flex-col max-md:items-start max-md:gap-4">
                                        <div>
                                            <p className="text-sm font-medium mb-2" style={{ ...FONTS.chart_legend, color: COLORS.light_gray_text }}>Permissions</p>
                                            <div className="flex gap-2">
                                                {item.permissions.map((p, i) => (
                                                    <span key={i} className="border-[#4C4C4C] border px-3 py-1 rounded-md text-xs">
                                                        {p}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {item.ips && (
                                            <div>
                                                <div>

                                                    <p className="text-sm font-medium mb-2 text-right" style={{ ...FONTS.chart_legend, color: COLORS.light_gray_text }}>IP Whitelist</p>
                                                </div>
                                                <div className="flex gap-2 justify-end flex-wrap">
                                                    {item.ips.map((ip, i) => (
                                                        <span key={i} className="px-3 py-1 text-xs border border-[#4C4C4C] rounded-md bg-gray-50">
                                                            {ip}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}

            {activeTab === "Webhooks" && <Webhooks />}
            {activeTab === "Integrations" && <IntegrationTab />}
            {activeTab === "API Endpoints" && <ApiEndpoints />}
            {activeTab === "Activity Logs" && <ActivityLogs />}

            <GenerateNewKey isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}
