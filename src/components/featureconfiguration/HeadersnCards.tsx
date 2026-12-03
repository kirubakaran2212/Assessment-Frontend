import React, { useState } from "react";
import { Plus } from "lucide-react";

import user from "../../assets/featurenconfig/user.svg";
import book from "../../assets/featurenconfig/book.svg";
import clock from "../../assets/featurenconfig/clock.svg";
import icon1 from "../../assets/featurenconfig/custom.svg";

import { COLORS, FONTS } from "../../constant/index";
import AddForm from "./AddForm";

const features = {
  stats: {
    activetrips: 12,
    pending: 5,
    advance: "24.5K",
    expenses: 12,
    spend: "85.2K",
  },
};

export const HeadersnCards: React.FC = () => {
  const [openAddForm, setOpenAddForm] = useState(false);

  const stats = [
    { icon: user, title: "Total Modules", value: features.stats.activetrips },
    { icon: book, title: "Essential Modules", value: features.stats.pending },
    { icon: clock, title: "API Enabled Orgs", value: features.stats.advance },
    { icon: icon1, title: "Custom Branding", value: features.stats.expenses },
  ];

  return (
    <>
      {/* Header */}
      <div className="mb-8 ml-2">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-3 gap-4">
          <div className="flex-1">
            <h1 style={{ ...FONTS.chart_Header, color: COLORS.header_red }}>
              Feature Configuration
            </h1>

            <p className="mt-1" style={{ ...FONTS.card_sub, color: COLORS.gray }}>
              Customize module access and system limits per organization
            </p>
          </div>

          {/* Right buttons */}
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
            <button
              onClick={() => setOpenAddForm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg mr-5"
              style={{
                background: COLORS.primary_black,
                color: COLORS.white,
                ...FONTS.chart_legend,
              }}
            >
              <Plus size={18} />
              Bulk Configure
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mr-2 ml-2">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="rounded-lg p-4 shadow-[0_0_12px_0_rgba(0,0,0,0.07)] bg-white flex flex-col justify-between"
          >
            <div className="flex items-center gap-3">
              <img src={stat.icon} className="w-12 h-12" alt={stat.title} />

              <div className="text-[16px] font-medium" style={{...FONTS.icontitle,color:COLORS.gray}}>
                {stat.title}
              </div>
            </div>

            <div className="flex justify-between mt-4">
              <div
                className="font-bold"
                style={{ ...FONTS.Large_card_Numbers, color: COLORS.primary_black }}
              >
                <span className="text-2xl">{stat.value}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AddForm Modal */}
      {openAddForm && (
        <AddForm {...({ isOpen: openAddForm, onClose: () => setOpenAddForm(false) } as any)} />
      )}
    </>
  );
};
