import { useState } from "react";
import { X } from "lucide-react";
import clipboard from "../../assets/featurenconfig/clipboard.png";
import books from "../../assets/featurenconfig/books.png";
import box from "../../assets/featurenconfig/box.png";
import building from "../../assets/featurenconfig/bulding.png";
import calender from "../../assets/featurenconfig/calender.png";
import cap from "../../assets/featurenconfig/cap.png";
import card from "../../assets/featurenconfig/card.png";
import tick from "../../assets/featurenconfig/blacktick.png";
import document from "../../assets/featurenconfig/document.png";
import door from "../../assets/featurenconfig/door.png";
import graph2 from "../../assets/featurenconfig/graphline.png";
import settings2 from "../../assets/featurenconfig/gear.png";
import graph from "../../assets/featurenconfig/bargraph.png";
import handshake from "../../assets/featurenconfig/handshake.png";
import heart from "../../assets/featurenconfig/heart.png";
import lock from "../../assets/featurenconfig/lock.png";
import man from "../../assets/featurenconfig/man.png";
import mike from "../../assets/featurenconfig/mike.png";
import moneybag from "../../assets/featurenconfig/moneybag.png";
import mobile from "../../assets/featurenconfig/mobile.png";
import plane from "../../assets/featurenconfig/plane.png";
import paperdoc from "../../assets/featurenconfig/documents.png";
import pencilpaper from "../../assets/featurenconfig/pencilpaper.png";
import plate from "../../assets/featurenconfig/plate.png";
import repeat from "../../assets/featurenconfig/repeat.png";
import select from "../../assets/featurenconfig/select.png";
import star from "../../assets/featurenconfig/star.png";
import thumbsup from "../../assets/featurenconfig/thumbsup.png";
import ticket from "../../assets/featurenconfig/ticket.png";
import trophy from "../../assets/featurenconfig/cup.png";
import users from "../../assets/featurenconfig/users.png";
import warning from "../../assets/featurenconfig/warning.png";
import yoga from "../../assets/featurenconfig/yoga.png";
import docsimg from "../../assets/featurenconfig/docicon.png";
import { COLORS, FONTS } from "../../constant";
// import { COLORS, FONTS } from "../../constant";
const features = [
  {
    id: "attendance",
    name: "Attendance Management",
    category: "Core HR",
    icon: clipboard,
  },
  {
    id: "leave",
    name: "Leave Management",
    category: "Core HR",
    icon: calender,
  },
  {
    id: "payroll",
    name: "Payroll & Payslip",
    category: "Core HR",
    icon: moneybag,
  },
  {
    id: "employee-records",
    name: "Employee Records",
    category: "Core HR",
    icon: users,
  },
  {
    id: "timesheet",
    name: "Timesheet Management",
    category: "Core HR",
    icon: clipboard,
  },

  {
    id: "recruitment",
    name: "Recruitment Pipeline",
    category: "Talent Management",
    icon: calender,
  },
  {
    id: "onboarding",
    name: "Employee Onboarding",
    category: "Talent Management",
    icon: select,
  },
  {
    id: "performance",
    name: "Performance Appraisal",
    category: "Talent Management",
    icon: star,
  },
  {
    id: "training",
    name: "Training Management",
    category: "Talent Management",
    icon: books,
  },
  {
    id: "learning",
    name: "Learning & Development",
    category: "Talent Management",
    icon: cap,
  },

  {
    id: "shift",
    name: "Shift & Roster",
    category: "Workforce",
    icon: calender,
  },
  { id: "task", name: "Task Management", category: "Workforce", icon: tick },
  {
    id: "approvals",
    name: "Manager Approvals",
    category: "Workforce",
    icon: thumbsup,
  },
  {
    id: "org-chart",
    name: "Organization Chart",
    category: "Workforce",
    icon: building,
  },

  {
    id: "document",
    name: "Document Management",
    category: "Services",
    icon: document,
  },
  {
    id: "travel",
    name: "Travel Management",
    category: "Services",
    icon: plane,
  },
  { id: "asset", name: "Asset Management", category: "Services", icon: box },
  {
    id: "canteen",
    name: "Canteen Management",
    category: "Services",
    icon: plate,
  },
  {
    id: "visitors",
    name: "Visitors Management",
    category: "Services",
    icon: door,
  },

  {
    id: "employee-engagement",
    name: "Employee Engagement",
    category: "Engagement",
    icon: heart,
  },
  {
    id: "rewards",
    name: "Rewards & Recognition",
    category: "Engagement",
    icon: trophy,
  },
  {
    id: "wellness",
    name: "Wellness Management",
    category: "Engagement",
    icon: yoga,
  },
  {
    id: "announcement",
    name: "Announcement Hub",
    category: "Engagement",
    icon: mike,
  },
  {
    id: "employee-referral",
    name: "Employee Referral",
    category: "Engagement",
    icon: handshake,
  },

  {
    id: "compliance",
    name: "Compliance Documentation",
    category: "Compliance",
    icon: lock,
  },
  {
    id: "audit",
    name: "Audit Logs",
    category: "Compliance",
    icon: pencilpaper,
  },
  {
    id: "analytics",
    name: "HR Analytics",
    category: "Compliance",
    icon: graph,
  },
  {
    id: "policy",
    name: "HR Policy Config",
    category: "Compliance",
    icon: settings2,
  },

  {
    id: "contract",
    name: "Contract Renewals",
    category: "Contracts",
    icon: clipboard,
  },
  {
    id: "employment-terms",
    name: "Employment Terms",
    category: "Contracts",
    icon: paperdoc,
  },
  { id: "exit", name: "Exit Management", category: "Contracts", icon: man },
  {
    id: "service-records",
    name: "Service Records",
    category: "Contracts",
    icon: books,
  },

  { id: "promotions", name: "Promotions", category: "Support", icon: graph2 },
  { id: "transfers", name: "Transfers", category: "Support", icon: repeat },
  {
    id: "grievance",
    name: "Grievance Management",
    category: "Support",
    icon: warning,
  },
  {
    id: "ticketing",
    name: "Ticketing System",
    category: "Support",
    icon: ticket,
  },

  { id: "endo-wallet", name: "Endo Wallet", category: "Financial", icon: card },
  {
    id: "mobile",
    name: "Mobile App Access",
    category: "Platform",
    icon: mobile,
  },
];

interface AddFormProps {
  isOpen: boolean;
  onClose: () => void;
}

function AddForm({ isOpen, onClose }: AddFormProps) {
  const [enabledFeatures, setEnabledFeatures] = useState<Set<string>>(new Set());
  const [isEditMode, setIsEditMode] = useState(true);

  const toggleFeature = (id: string) => {
    if (!isEditMode) return;

    const updated = new Set(enabledFeatures);
    if (updated.has(id)) {
      updated.delete(id);
    } else {
      updated.add(id);
    }
    setEnabledFeatures(updated);
  };

  const getFileCount = () => `${enabledFeatures.size} Files`;

  if (!isOpen) return null;

  return (
   <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-3 z-50">
  <div className="w-full max-w-3xl bg-white rounded-lg shadow-lg max-h-[95vh] flex flex-col">

    {/* HEADER */}
    <div className="flex items-center justify-between px-4 py-3">
      <div>
        <h2 style={{...FONTS.Table_Header,color :COLORS.gray}} className="text-base font-semibold text-gray-900">
          Configure Features - Multiple Organizations
        </h2>
        <p className="text-xs"style={{color:COLORS.gray}}>
          Enable or disable modules and set resource limits
        </p>
      </div>

      <button onClick={onClose} className="text-white bg-[#4C4C4C] rounded-full">
        <X size={25} />
      </button>
    </div>

    {/* SCROLLABLE CONTENT */}
    <div className="flex-1 overflow-y-auto">

      {/* SECTION TITLE */}
      <p className="px-4 pt-4 pb-2 text-sm font-semibold text-gray-800">
        Module Access
      </p>

      {/* GRID (Responsive) */}
      <div className="px-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {features.map((feature) => {
          const isEnabled = enabledFeatures.has(feature.id);
          return (
            <div
              key={feature.id}
              className="flex items-center justify-between px-3 py-3 rounded-md border border-[#4C4C4C1A] bg-white"
            >
              {/* Info */}
              <div className="flex items-center gap-2">
                <img src={feature.icon} className="w-5 h-5" alt="" />
                <div>
                  <p className="text-xs font-medium" style={{color:COLORS.gray}}>{feature.name}</p>
                  <p className="text-[10px]"style={{color:COLORS.gray}}>
                    {feature.category}
                  </p>
                </div>
              </div>

              {/* Toggle */}
              <button
                onClick={() => toggleFeature(feature.id)}
                disabled={!isEditMode}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition 
                  ${isEnabled ? "bg-green-500" : "bg-gray-300"} 
                  ${!isEditMode ? "opacity-40 cursor-not-allowed" : ""}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                    ${isEnabled ? "translate-x-5" : "translate-x-1"}`}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* RESOURCE LIMIT SECTION */}
      <div className="px-4 py-5">
        <p style={{...FONTS.Table_Header,color :COLORS.gray}}  className="text-sm font-semibold text-gray-800 mb-3">
          Resource Limits
        </p>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-gray-600 mb-1 block">
              Maximum Employees
            </label>
            <input
              type="number"
              placeholder="100"
              className="w-full bg-gray-100 rounded-md px-3 py-2 text-sm text-gray-700"
            />
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-1 block">
              Storage Limit (GB)
            </label>
            <input
              type="number"
              placeholder="50"
              className="w-full bg-gray-100 rounded-md px-3 py-2 text-sm text-gray-700"
            />
          </div>
        </div>
          <div className="flex justify-end gap-3 px-4 py-3  bg-white">
      <button className="px-4 py-2 border rounded-md text-sm text-gray-700">
        Cancel
      </button>

      <button style={{...FONTS.button_Text,background:COLORS.gray}} className="px-5 py-2  text-white text-sm rounded-md flex gap-2">
       <div> <img src={ docsimg} alt="" className="h-5 w-5"/></div>
      <div>
          Save Configuration ({getFileCount()})
      </div>
      </button>
    </div>
      </div>
    </div>

 
  
  </div>
</div>

  );
}

export default AddForm;
