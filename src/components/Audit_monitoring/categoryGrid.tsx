import {
  Users,
  Shell,
  Clock4,
  Settings,
  Heart,
  Shield,
  TrendingUp,
  Folder,
  DollarSign,
  FileText
} from "lucide-react";
import { CategoryCard } from "./categoryCard";
import SummaryTopCards from "./summaryCard";
import { COLORS, FONTS } from "../../constant";

export function CategoryGrid() {
  const tabs = [
    "Upload Certificate",
    "Core HR",
    "Talent Mgmt",
    "Workforce",
    "Service",
    "Engagement",
    "Compliance",
    "Contracts",
    "Career",
    "Support",
    "Financial"
  ];

  const categories = [
    {
      icon: (
        <div className="p-3 rounded-xl bg-blue-100">
          <Users className="w-5 h-5 text-blue-600" />
        </div>
      ),
      title: "Core HR",
      modules: "37 Modules",
      adoption: "81%",
      users: "922K",
      borderColor: "border-blue-300",
      bgColor: "bg-blue-50"
    },
    {
      icon: (
        <div className="p-3 rounded-xl bg-green-100">
          <Shell className="w-5 h-5 text-green-600" />
        </div>
      ),
      title: "Talent Mgmt",
      modules: "12 Modules",
      adoption: "68%",
      users: "457K",
      borderColor: "border-green-300",
      bgColor: "bg-green-50"
    },
    {
      icon: (
        <div className="p-3 rounded-xl bg-purple-100">
          <Clock4 className="w-5 h-5 text-purple-600" />
        </div>
      ),
      title: "Workforce",
      modules: "18 Modules",
      adoption: "89%",
      users: "1246K",
      borderColor: "border-purple-300",
      bgColor: "bg-purple-50"
    },
    {
      icon: (
        <div className="p-3 rounded-xl bg-orange-100">
          <Settings className="w-5 h-5 text-orange-600" />
        </div>
      ),
      title: "Service",
      modules: "15 Modules",
      adoption: "72%",
      users: "343K",
      borderColor: "border-orange-300",
      bgColor: "bg-orange-50"
    },
    {
      icon: (
        <div className="p-3 rounded-xl bg-pink-100">
          <Heart className="w-5 h-5 text-pink-600" />
        </div>
      ),
      title: "Engagement",
      modules: "9 Modules",
      adoption: "58%",
      users: "235K",
      borderColor: "border-pink-300",
      bgColor: "bg-pink-50"
    },
    {
      icon: (
        <div className="p-3 rounded-xl bg-red-100">
          <Shield className="w-5 h-5 text-red-500" />
        </div>
      ),
      title: "Compliance",
      modules: "8 Modules",
      adoption: "76%",
      users: "389K",
      borderColor: "border-red-300",
      bgColor: "bg-red-50"
    },
    {
      icon: (
        <div className="p-3 rounded-xl bg-amber-100">
          <FileText className="w-5 h-5 text-amber-500" />
        </div>
      ),
      title: "Contracts",
      modules: "6 Modules",
      adoption: "65%",
      users: "278K",
      borderColor: "border-amber-300",
      bgColor: "bg-amber-50"
    },
    {
      icon: (
        <div className="p-3 rounded-xl bg-violet-100">
          <TrendingUp className="w-5 h-5 text-violet-500" />
        </div>
      ),
      title: "Career",
      modules: "7 Modules",
      adoption: "54%",
      users: "198K",
      borderColor: "border-violet-300",
      bgColor: "bg-violet-50"
    },
    {
      icon: (
        <div className="p-3 rounded-xl bg-green-100">
          <Folder className="w-5 h-5 text-green-600" />
        </div>
      ),
      title: "Support",
      modules: "5 Modules",
      adoption: "82%",
      users: "413K",
      borderColor: "border-green-300",
      bgColor: "bg-green-50"
    },
    {
      icon: (
        <div className="p-3 rounded-xl bg-blue-100">
          <DollarSign className="w-5 h-5 text-blue-700" />
        </div>
      ),
      title: "Financial",
      modules: "11 Modules",
      adoption: "91%",
      users: "635K",
      borderColor: "border-blue-300",
      bgColor: "bg-blue-50"
    }
  ];

  return (
    <div className="w-full shadow-sm bg-white rounded-lg p-4">
      <h1 style={{ ...FONTS.card_headers, color: COLORS.grey }}>
        Module Categories Overview
      </h1>
      <p
        className="mb-4"
        style={{ ...FONTS.headers_description, color: COLORS.grey }}
      >
        Select A Category To View Detailed Analytics
      </p>

      <div className="flex gap-3 overflow-x-auto pb-3 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            className="px-4 py-2 rounded-md border bg-white hover:bg-black hover:text-white whitespace-nowrap"
            style={{ ...FONTS.card_sub }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <SummaryTopCards />
      </div>

  
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {categories.map((category, index) => (
          <CategoryCard key={index} {...category} />
        ))}
      </div>
    </div>
  );
}
