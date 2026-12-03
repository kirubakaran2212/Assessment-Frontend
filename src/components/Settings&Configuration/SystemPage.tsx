import { useState } from "react";
import { Settings } from "lucide-react";
import icon1 from "../../assets/settings&configuration/Container (16).png";
import icon2 from "../../assets/settings&configuration/Container (17).png";
import icon3 from "../../assets/settings&configuration/Container (18).png";
import icon4 from "../../assets/settings&configuration/Container (19).png";
import icon5 from "../../assets/settings&configuration/Container (20).png";
import icon6 from "../../assets/settings&configuration/Container (21).png";
import icon7 from "../../assets/settings&configuration/Container (22).png";
import icon8 from "../../assets/settings&configuration/Container (23).png";
import { COLORS, FONTS } from "../../constant";
import img1 from "../../assets/settings&configuration/Container (24).png";
import img2 from "../../assets/settings&configuration/Container (25).png";
import img3 from "../../assets/settings&configuration/Container (26).png";
import img4 from "../../assets/settings&configuration/Container (27).png";

export default function SystemSettingsPage() {
    /*-- SYSTEM TOGGLES -- */
    const [toggles, setToggles] = useState({
        maintenanceMode: false,
        allowRegistrations: true,
        publicApiAccess: true,
        emailNotifications: true,
        smsNotifications: true,
        enforce2FA: true,
        auditLogging: true,
        automatedBackups: true,
    });

    const switchToggle = (key: keyof typeof toggles) =>
        setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

    const toggleItems = [
        {
            key: "maintenanceMode",
            icon: icon1,
            title: "Maintenance Mode",
            desc: "Put the platform in maintenance mode (only Super Admins can access)",
        },
        {
            key: "allowRegistrations",
            icon: icon2,
            title: "Allow New Registrations",
            desc: "Allow new organizations to register on the platform",
        },
        {
            key: "publicApiAccess",
            icon: icon3,
            title: "Public API Access",
            desc: "Enable public API access for integrations",
        },
        {
            key: "emailNotifications",
            icon: icon4,
            title: "Email Notifications",
            desc: "Send system-wide email notifications",
        },
        {
            key: "smsNotifications",
            icon: icon5,
            title: "SMS Notifications",
            desc: "Send SMS notifications (charges apply)",
        },
        {
            key: "enforce2FA",
            icon: icon6,
            title: "Enforce 2FA",
            desc: "Require two-factor authentication for all Super Admins",
        },
        {
            key: "auditLogging",
            icon: icon7,
            title: "Audit Logging",
            desc: "Record all system activities for compliance",
        },
        {
            key: "automatedBackups",
            icon: icon8,
            title: "Automated Backups",
            desc: "Run scheduled backups automatically",
        },
    ] as const;

    /* -- PERFORMANCE + OPTIMIZATION -- */
    const [enableCaching, setEnableCaching] = useState(false);
    const [debugMode, setDebugMode] = useState(false);

    /*-- THIRD-PARTY INTEGRATIONS-- */
    const [providers, setProviders] = useState([
        {
            id: "slack",
            name: "Slack",
            connected: true,
            iconUrl: img1,
        },
        {
            id: "teams",
            name: "Microsoft Teams",
            connected: false,
            iconUrl: img2,
        },
        {
            id: "google",
            name: "Google Workspace",
            connected: true,
            iconUrl: img3,
        },
        {
            id: "salesforce",
            name: "Salesforce",
            connected: false,
            iconUrl: img4,
        },
    ]);

    const toggleProvider = (id: string) =>
        setProviders((prev) =>
            prev.map((p) => (p.id === id ? { ...p, connected: !p.connected } : p))
        );

    /*-- UI HELPERS -- */
    const toggleClass = (on: boolean) =>
        `relative inline-flex h-6 w-11 items-center rounded-full transition ${on ? "bg-gray-900" : "bg-gray-300"
        }`;

    const knobClass = (on: boolean) =>
        `inline-block h-4 w-4 rounded-full bg-white transition ${on ? "translate-x-6" : "translate-x-1"
        }`;

    return (
        <div className="w-full space-y-8">
            {/*-- SYSTEM TOGGLES-- */}
            <div className="bg-white rounded-lg p-6">
                <h2 className="text-[15px] font-semibold text-gray-800" style={{ ...FONTS.card_headers, color: COLORS.grey }}>System Toggles</h2>
                <p className="text-sm text-gray-500 mt-1" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
                    Enable or Disable System Features
                </p>

                <div className="flex flex-col mt-6">
                    {toggleItems.map(({ key, icon, title, desc }) => (
                        <div
                            key={key}
                            className="flex items-center justify-between py-3 p-3 gap-6 shadow-sm"
                        >
                            <div className="flex items-start gap-2">
                                <div className="p-2 rounded-xl text-blue-600 flex items-center justify-center">
                                    <img src={icon} alt={title} className="w-8 h-8" />
                                </div>

                                <div>
                                    <p
                                        className="text-sm font-semibold text-gray-800"
                                        style={{ ...FONTS.button_Text, color: COLORS.grey }}
                                    >
                                        {title}
                                    </p>
                                    <p
                                        className="text-sm text-gray-500 py-2"
                                        style={{ ...FONTS.large_card_description1, color: COLORS.grey }}
                                    >
                                        {desc}
                                    </p>
                                </div>
                            </div>

                            {/* Toggle Button */}
                            <button
                                onClick={() => switchToggle(key)}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${toggles[key] ? "bg-gray-900" : "bg-gray-300"
                                    }`}
                            >
                                <span
                                    className={`inline-block h-4 w-4 rounded-full bg-white transition ${toggles[key] ? "translate-x-6" : "translate-x-1"
                                        }`}
                                />
                            </button>
                        </div>
                    ))}
                </div>

            </div>

            {/*-- PERFORMANCE & OPTIMIZATION -- */}
            <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-800" style={{ ...FONTS.card_headers, color: COLORS.grey }}>
                    Performance & Optimization
                </h3>
                <p className="text-sm text-gray-500 mt-1" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
                    System performance and caching settings
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-white rounded-lg p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-gray-800" style={{ ...FONTS.large_card_description3, color: COLORS.grey }}>Enable Caching</p>
                            <p className="text-sm text-gray-500 mt-1" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>
                                Use Redis caching for better performance
                            </p>
                        </div>
                        <button
                            onClick={() => setEnableCaching((s) => !s)}
                            className={toggleClass(enableCaching)}
                        >
                            <span className={knobClass(enableCaching)} />
                        </button>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-lg p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-gray-800" style={{ ...FONTS.large_card_description3, color: COLORS.grey }}>Debug Mode</p>
                            <p className="text-sm text-gray-500 mt-1" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>
                                Enable detailed error logging
                            </p>
                        </div>
                        <button
                            onClick={() => setDebugMode((s) => !s)}
                            className={toggleClass(debugMode)}
                        >
                            <span className={knobClass(debugMode)} />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div>
                        <label className="text-sm text-gray-600" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>Cache Duration</label>
                        <div className="mt-2 bg-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 shadow-sm" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>
                            60 Min
                        </div>
                    </div>

                    <div>
                        <label className="text-sm text-gray-600" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>Session Timeout</label>
                        <div className="mt-2 bg-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 shadow-sm" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>
                            30 Min
                        </div>
                    </div>

                    <div>
                        <label className="text-sm text-gray-600" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>Max Concurrent Users</label>
                        <div className="mt-2 bg-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 shadow-sm" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>
                            5000
                        </div>
                    </div>

                    <div>
                        <label className="text-sm text-gray-600" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>API Rate Limit</label>
                        <div className="mt-2 bg-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 shadow-sm" style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>
                            1000 Requests/hr
                        </div>
                    </div>
                </div>
            </div>

            {/*-- THIRD-PARTY INTEGRATIONS-- */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-800" style={{ ...FONTS.card_headers, color: COLORS.grey }}>
                    Third-Party Integrations
                </h3>
                <p className="text-sm text-gray-500 mt-1" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
                    Manage external services integrations
                </p>

                <div className="mt-6">
                    {providers.map((p) => (
                        <div
                            key={p.id}
                            className="py-4 flex items-center justify-between gap-4 shadow-sm"
                        >
                            <div className="flex items-center gap-4 ">
                                <div className="w-10 h-10 rounded-lg flex items-center justify-center ">
                                    <img
                                        src={p.iconUrl}
                                        alt={p.name}
                                        className="w-8 h-8 object-cover rounded "
                                    />
                                </div>

                                <div>
                                    <div className="flex flex-col">
                                        <p className="text-sm font-medium text-gray-800 " style={{ ...FONTS.large_card_description2, color: COLORS.grey }}>{p.name}</p>
                                        <span
                                            className={`text-xs font-medium px-2 rounded-md py-2   ${p.connected
                                                ? "bg-green-100 text-green-700"
                                                : "bg-gray-100 text-gray-600"
                                                }`}
                                        >
                                            {p.connected ? "Connected" : "Disconnected"}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button className="p-2 rounded-md bg-white ">
                                    <Settings className="w-4 h-4 text-gray-600 " />
                                </button>
                                <button
                                    onClick={() => toggleProvider(p.id)}
                                    className={toggleClass(p.connected)}
                                >
                                    <span className={knobClass(p.connected)} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
