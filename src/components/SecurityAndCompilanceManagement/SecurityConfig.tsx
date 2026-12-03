import React from "react";
import { Key, ShieldCheck } from "lucide-react";
import { COLORS, FONTS } from "../../constant";
import settingIcon from "../../assets/security/settings.png"


const SecurityConfig = () => {

  const getStatusColors = (title: any) => {
    switch (title) {
      case "MFA Enabled":
        return {
          iconColor: "text-blue-600",
          bgColor: "bg-[#155DFC0D]",
          borderColor: "border-blue-300",
          iconBgColor: "bg-blue-100",
        };

      case "Password Policy":
        return {
          iconColor: "text-green-600",
          bgColor: "bg-[#00A63E0D]",
          borderColor: "border-green-300",
          iconBgColor: "bg-green-100",
        };

      case "Session Security":
        return {
          iconColor: "text-purple-600",
          bgColor: "bg-[#9810FA0D]",
          borderColor: "border-purple-300",
          iconBgColor: "bg-purple-100",
        };

      default:
        return {
          iconColor: "text-gray-600",
          bgColor: "bg-gray-50",
          borderColor: "border-gray-300",
          iconBgColor: "bg-gray-200",
        };
    }
  };


  const items = [
    {
      title: "MFA Enabled",
      percent: "90.9% adoption",
      icon: <Key className="w-6 h-6" />,
      btn: "Configure MFA",
    },
    {
      title: "Password Policy",
      percent: "96.5% Compliant",
      icon: <Key className="w-6 h-6" />,
      btn: "Configure Policy",
    },
    {
      title: "Session Security",
      percent: "847 Active",
      icon: <Key className="w-6 h-6" />,
      btn: "Configure Sessions",
    },
  ];

  return (
    <div className="mt-8 rounded-lg shadow-[0px_0px_12px_0px_#0000001A] p-6 md:p-8" style={{ color: COLORS.grey }}>
      <div className="max-w-7xl mx-auto">
    
        <div className="mb-6">
          <h1
            className="text-2xl md:text-3xl font-bold mb-2"
            style={{ ...FONTS.card_headers }}
          >
            Security Configuration
          </h1>
          <p
            className="text-sm md:text-base"
            style={{ ...FONTS.headers_description }}
          >
            Manage Global Security Settings And Enforcement Policies
          </p>
        </div>

        <div className="bg-white shadow-[0px_0px_12px_0px_#0000001A] rounded-lg p-4 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="text-sm">
            Security policies are enforced globally across all{" "}
            <span className="font-semibold">2,458</span> users and{" "}
            <span className="font-semibold">247</span> organizations.
          </p>
        </div>

     
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, index) => {
            const colors = getStatusColors(item.title);

            return (
              <div
                key={index}
                className={`border-2 ${colors.borderColor} ${colors.bgColor} rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200`}
              >
      
                <div className="flex items-start gap-3 mb-5">
                  <div className={`p-3 rounded-lg ${colors.iconBgColor}`}>
                    <div className={colors.iconColor}>{item.icon}</div>
                  </div>

                  <div className="flex-1">
                    <h3
                      className="font-semibold text-base mb-1"
                      style={{ ...FONTS.card_headers }}
                    >
                      {item.title}
                    </h3>
                    <span
                      className="text-sm"
                      style={{ ...FONTS.Table_Body3 }}
                    >
                      {item.percent}
                    </span>
                  </div>
                </div>

                <button className="w-full cursor-pointer  bg-white py-2.5 rounded-lg flex items-center justify-center gap-2  text-sm font-medium transition-colors">
                 <img src={settingIcon}/> {item.btn}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SecurityConfig;
