import React from 'react'
import { COLORS, FONTS } from "../../constant/index";


interface Tabs {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Tabs: React.FC<Tabs> = ({
  activeTab,
  setActiveTab,
}) => {
  const tabs = [
    { id: "organization", label: "Organaizations" },
    { id: "module", label: "Module Library" },
    { id: "resource", label: "Resource Limits" },
    { id: "api", label: "API Configuration" },
    { id: "brand", label: "Branding" },
  ];

  return (
    <>
      <div className='mr-2 ml-2'>
        {/* Tabs */}
        
          <div className="flex gap-2 py-2 mt-5  overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-1 rounded-md whitespace-nowrap transition-colors cursor-pointer border-[#4C4C4C0D] bg-[#4C4C4C0D] ${
                  activeTab === tab.id
                    ? "text-white"
                    : "text-[#4C4C4C]"
                }`}
                style={{
                  ...FONTS.card_headers1,
                  backgroundColor:
                    activeTab === tab.id ? COLORS.primary_black : COLORS.white,
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        

       
      </div>
    </>
  );
};
