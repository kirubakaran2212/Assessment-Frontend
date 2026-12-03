import { useState, useEffect } from "react";
import { COLORS, FONTS } from "../../constant";
import payicon from "../../assets/settings&configuration/Icon (24).png";
import SuperAdminClient from "../../api";
import { toast } from "react-toastify";
import { RefreshCw, ShieldCheck } from "lucide-react";

export default function PaymentPage() {
    const [payment, setPayment] = useState({
        stripePublishable: "",
        stripeSecret: "",
        razorpayKey: "",
        razorpayToken: "",
        razorpayWebhookSecret: "",
        paypalClient: "",
        paypalSecret: "",
        isTestMode: true,
    });
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const loadConfig = async () => {
            try {
                setLoading(true);
                const res: any = await SuperAdminClient.payment.getConfig();
                if (res?.data) {
                    setPayment((prev) => ({ ...prev, ...res.data }));
                } else if (res) {
                    setPayment((prev) => ({ ...prev, ...res }));
                }
            } catch (err: any) {
                console.error("Failed to load payment config:", err);
            } finally {
                setLoading(false);
            }
        };
        loadConfig();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setPayment({ ...payment, [e.target.name]: value });
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setSaving(true);
            await SuperAdminClient.payment.updateConfig(payment);
            toast.success("Payment gateway configuration updated successfully!");
        } catch (err: any) {
            toast.error(err?.response?.data?.message || err?.message || "Failed to update configuration");
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSave} className="bg-white rounded-lg shadow-sm p-6 w-full space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-[16px] font-medium mb-1" style={{ ...FONTS.card_headers, color: COLORS.grey }}>
                        Payment Gateway Configuration
                    </h2>
                    <p className="text-sm" style={{ ...FONTS.headers_description, color: COLORS.grey }}>
                        Configure secure payment processors, API keys, and sandbox modes for subscriptions
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                        <input
                            type="checkbox"
                            name="isTestMode"
                            checked={payment.isTestMode}
                            onChange={handleChange}
                            className="rounded border-gray-300 text-red-600 focus:ring-red-500 w-4 h-4"
                        />
                        <span>Sandbox / Test Mode</span>
                    </label>
                </div>
            </div>

            {loading && (
                <div className="py-4 text-xs text-gray-500 flex items-center gap-2">
                    <RefreshCw size={14} className="animate-spin" /> Loading credentials from authoritative vault...
                </div>
            )}

            {/* Stripe */}
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200/80 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-indigo-600" /> Stripe Processor
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
                        Publishable Key
                        <input
                            name="stripePublishable"
                            value={payment.stripePublishable}
                            onChange={handleChange}
                            placeholder="pk_live_... or pk_test_..."
                            className="bg-white border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-red-500 font-mono"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
                        Secret Key
                        <input
                            type="password"
                            name="stripeSecret"
                            value={payment.stripeSecret}
                            onChange={handleChange}
                            placeholder="sk_live_... or sk_test_..."
                            className="bg-white border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-red-500 font-mono"
                        />
                    </label>
                </div>
            </div>

            {/* Razorpay */}
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200/80 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-blue-600" /> Razorpay Processor
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
                        Key ID
                        <input
                            name="razorpayKey"
                            value={payment.razorpayKey}
                            onChange={handleChange}
                            placeholder="rzp_live_... or rzp_test_..."
                            className="bg-white border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-red-500 font-mono"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
                        Key Secret / Auth Token
                        <input
                            type="password"
                            name="razorpayToken"
                            value={payment.razorpayToken}
                            onChange={handleChange}
                            placeholder="Secret token..."
                            className="bg-white border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-red-500 font-mono"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700 md:col-span-2">
                        Webhook Secret
                        <input
                            type="password"
                            name="razorpayWebhookSecret"
                            value={payment.razorpayWebhookSecret}
                            onChange={handleChange}
                            placeholder="whsec_... (Razorpay Dashboard > Webhooks)"
                            className="bg-white border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-red-500 font-mono"
                        />
                    </label>
                </div>
            </div>

            {/* Paypal */}
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200/80 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-amber-600" /> PayPal Processor
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
                        Client ID
                        <input
                            name="paypalClient"
                            value={payment.paypalClient}
                            onChange={handleChange}
                            placeholder="PayPal Client ID..."
                            className="bg-white border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-red-500 font-mono"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
                        Client Secret
                        <input
                            type="password"
                            name="paypalSecret"
                            value={payment.paypalSecret}
                            onChange={handleChange}
                            placeholder="PayPal Secret..."
                            className="bg-white border border-gray-200 rounded-md px-3 py-2 text-xs outline-none focus:border-red-500 font-mono"
                        />
                    </label>
                </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-2">
                <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-black hover:bg-[#2b2b2b] text-white px-5 py-2.5 rounded-lg text-xs font-semibold transition cursor-pointer shadow-sm"
                >
                    {saving ? (
                        <RefreshCw size={14} className="animate-spin" />
                    ) : (
                        <img src={payicon} className="w-4 h-4 object-contain" alt="save" />
                    )}
                    {saving ? "Saving Changes..." : "Save Payment Settings"}
                </button>
            </div>
        </form>
    );
}
