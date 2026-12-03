import React, { useState } from "react";
import ScoreCard from "../../components/security/ScoreCard";

import user from "../../assets/security/user.png";
import book from "../../assets/security/book.png";
import clock from "../../assets/security/clock.png";
import teacher from "../../assets/security/teacher.png";

import CertificatesSection from "../../components/security/CertificatesSection";
import SecurityIncidentsPage from "../../components/security/IncidentCard";
import GDPRRequestsTable from "../../components/security/RequestsTable";
import DataRetentionPolicies from "../../components/security/DataRetentionPolicies";
import { COLORS, FONTS } from "../../constant";
import refreshIcon from "../../assets/security/refresh.png"
import exportImg from "../../assets/security/export.png"
import run from "../../assets/security/shield.png"
import SecurityConfig from "../../components/SecurityAndCompilanceManagement/SecurityConfig";
import AccessControl from "../../components/SecurityAndCompilanceManagement/AccessControl";

const tabs = [
  "Compliance Certificates",
  "Security Incidents",
  "Data Privacy",
  "Data Retention",
  "Security Config",
  "Access Control",
];

const SecurityCompliance: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
   <div className="min-h-screen p-4 sm:p-6">
  {/* Header */}
  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
    <div>
      <h1 className="text-xl sm:text-2xl font-semibold" style={{...FONTS.chart_Header,color:COLORS.header_red}}>
        Security & Compliance Management
      </h1>
      <p className="text-sm sm:text-base text-gray-500 mt-1" style={{...FONTS.card_sub,color:COLORS.grey}}>
        Ensure proper security controls, monitoring, and data privacy management.
      </p>
    </div>

    <div className="flex flex-wrap gap-3 mt-4 md:mt-0">
      <button
        className="flex items-center gap-2 px-4 py-3 w-full sm:w-auto h-12 rounded-lg bg-white border border-gray-300 shadow-sm text-sm cursor-pointer"
       style={{...FONTS.chart_legend,color:COLORS.gray}}
      >
        <img src={refreshIcon} alt="refresh icon" className="w-5 h-5" />
        Refresh
      </button>

      <button
        className="flex items-center gap-2 px-4 py-3 w-full sm:w-auto h-12 rounded-lg bg-white border border-gray-300 shadow-sm text-sm cursor-pointer"
        style={{...FONTS.chart_legend,color:COLORS.gray}}
      >
        <img src={exportImg} alt="export" className="w-5 h-5 object-contain" />
        Export Report
      </button>

      <button
        className="flex items-center gap-2.5 px-4 py-3 w-full sm:w-auto h-12 rounded-lg bg-[#1D1D25] text-white shadow-sm text-sm cursor-pointer"
        style={{ ...FONTS.chart_legend, color: COLORS.white }}
      >
        <img src={run} alt="run" className="w-5 h-5 object-contain" />
        Run Security Scan
      </button>
    </div>
  </div>

  {/* Score Cards */}
  <div  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
    <ScoreCard
      title="Security Score" 
      value="94/100"
      subText="+9.4% vs this month"
      icon={<img src={user} className="w-6 h-6" alt="icon" />}
      iconBg="bg-[#8150C5]"
    />
    <ScoreCard
      title="Active Compliances"
      value="5"
      subText="2 Expiring Soon"
      icon={<img src={book} className="w-6 h-6" alt="icon" />}
      iconBg="bg-[#2D9BDB]"
    />
    <ScoreCard
      title="Pending Incidents"
      value="4"
      subText="138 Resolved"
      icon={<img src={clock} className="w-6 h-6" alt="icon" />}
      iconBg="bg-[#EA7135]"
    />
    <ScoreCard
      title="Privacy Requests"
      value="23"
      subText="Last 30 Days"
      icon={<img src={teacher} className="w-6 h-6" alt="icon" />}
      iconBg="bg-[#22D048]"
    />
  </div>

  {/* Tabs */}
 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mt-8 w-full">
  {tabs.map((tab, index) => {
    const isActive = activeIndex === index; 

    return (
      <button
        key={index}
        onClick={() => setActiveIndex(index)}
        className="flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 transition-all duration-200 cursor-pointer w-full"
        style={{
          height: "42px",
          ...FONTS.card_headers1 ,

          ...(isActive
            ? {
                backgroundColor: "#1D1D25",
                color: COLORS.white,
                borderColor: "#1D1D25",
                fontWeight: 600,
              }
            : {
                backgroundColor: "#69696A0D",
                color: COLORS.grey,
                borderColor: "#69696A0D",
                ...FONTS.card_headers1 ,
              }),
        }}
      >
        {tab}
      </button>
    );
  })}
</div>


  {/* Tab Content */}
  <div className="mt-6">
    {activeIndex === 0 && <CertificatesSection />}
    {activeIndex === 1 && <SecurityIncidentsPage />}
    {activeIndex === 2 && <GDPRRequestsTable />}
    {activeIndex === 3 && <DataRetentionPolicies />}
    {activeIndex === 4 && <SecurityConfig />}
    {activeIndex === 5 && <AccessControl />}
  </div>
</div>

  );
};

export default SecurityCompliance;
