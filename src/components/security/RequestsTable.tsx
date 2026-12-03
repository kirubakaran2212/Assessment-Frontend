import { useState } from "react";
import { COLORS, FONTS } from "../../constant";
import downloadImg from "../../assets/security/export.png";
import down from "../../assets/security/arrow-down.png";
import eyeImg from "../../assets/security/eye.png";

type Request = {
  id: string;
  type: string;
  tagColor: string;
  requester: string;
  email: string;
  organization: string;
  requestDate: string;
  status: "Completed" | "Pending" | "In Progress";
  handler: string;
};

const data: Request[] = [
  {
    id: "GDPR-2024-3421",
    type: "Data Access",
    tagColor: "bg-gray-100 text-gray-700",
    requester: "Sarah Johnson",
    email: "sarah@acme.com",
    organization: "Acme Corporation",
    requestDate: "2024-11-08 10:30:00",
    status: "Completed",
    handler: "Emma Wilson",
  },

  {
    id: "GDPR-2024-3422",
    type: "Data Deletion",
    tagColor: "bg-gray-100 text-gray-700",
    requester: "John Smith",
    email: "john@techstart.com",
    organization: "TechStart Inc",
    requestDate: "2024-11-08 10:30:00",
    status: "In Progress",
    handler: "Michael Chen",
  },

  {
    id: "GDPR-2024-3423",
    type: "Data Rectification",
    tagColor: "bg-gray-100 text-gray-700",
    requester: "Lisa Martinez",
    email: "lisa@digital.com",
    organization: "Digital Dynamics",
    requestDate: "2024-11-08 10:30:00",
    status: "Completed",
    handler: "Robert Taylor",
  },

  {
    id: "GDPR-2024-3424",
    type: "Data Portability",
    tagColor: "bg-gray-100 text-gray-700",
    requester: "David Park",
    email: "david@innovation.com",
    organization: "Innovation Labs",
    requestDate: "2024-11-08 10:30:00",
    status: "Pending",
    handler: "Emma Wilson",
  },
];

const getStatusColor = (status: Request["status"]) => {
  switch (status) {
    case "Completed":
      return "bg-[#00A63E1A] text-[#00A63E]";
    case "Pending":
      return "bg-[#F59E0B1A] text-[#F59E0B]";
    case "In Progress":
      return "bg-[#2B7FFF1A] text-[#2B7FFF]";
  }
};

export default function GDPRRequestsTable() {
  const [filter] = useState("All Requests");

  return (
    <div
      className="
        rounded-lg shadow-md bg-white border border-gray-200
        mt-8 p-3 sm:p-4 md:p-6 w-full overflow-hidden
      "
      style={{ boxShadow: "0px 4px 10px #0000001A" }}
    >
      {/* heading */}
      <div className="
        flex flex-col md:flex-row md:items-center md:justify-between
        gap-4 mb-6
      ">
        <div className="max-w-full">
          <h2
            className="text-base sm:text-lg font-semibold"
            style={{ ...FONTS.card_headers, color: COLORS.grey }}
          >
            Data Privacy & Consent Management
          </h2>

          <p
            className="text-xs sm:text-sm text-gray-500"
            style={{ ...FONTS.headers_description, color: COLORS.grey }}
          >
            Handle GDPR Requests, Consent Management, And Data Subject Rights
          </p>
        </div>

        {/* buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
          <button
            className="
              flex items-center justify-between border border-gray-200 
              bg-[#4C4C4C0D] shadow-xs rounded-lg text-sm
              w-full sm:w-[200px] h-[42px] sm:h-12 px-4
            "
            style={{ ...FONTS.large_card_subHeader2 }}
          >
            <span>{filter}</span>
            <img src={down} className="w-4 h-4 object-contain" />
          </button>

          <button
            className="
              flex items-center justify-center border border-gray-200 
              shadow-xs rounded-lg text-sm
              w-full sm:w-[181px] h-[42px] sm:h-12 px-4 gap-2 cursor-pointer
            "
            style={{ ...FONTS.large_card_description5 }}
          >
            <img src={downloadImg} className="w-4 h-4 object-contain" />
            <span className="whitespace-nowrap">Export Report</span>
          </button>
        </div>
      </div>

      {/* table */}
      <div className="overflow-x-auto w-full">
        <table className="w-full min-w-[900px] text-sm border-collapse">
          <thead>
            <tr
              className="bg-[#F9F9F9] text-gray-600"
              style={{ ...FONTS.button_Text, color: COLORS.grey }}
            >
              <th className="py-3 px-3 text-left">Request ID</th>
              <th className="py-3 px-3 text-left">Type</th>
              <th className="py-3 px-3 text-left">Requester</th>
              <th className="py-3 px-3 text-left">Organization</th>
              <th className="py-3 px-3 text-left">Request Date</th>
              <th className="py-3 px-3 text-left">Status</th>
              <th className="py-3 px-3 text-left">Handler</th>
              <th className="py-3 px-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                {/* id */}
                <td
                  className="py-3 px-3 whitespace-nowrap"
                  style={{ ...FONTS.headers_description, color: COLORS.grey }}
                >
                  {item.id}
                </td>

                {/* type */}
                <td className="py-3 px-3">
                  <span
                    className={`
                      flex items-center justify-center text-xs rounded-lg
                      ${item.tagColor}
                    `}
                    style={{
                      width: "128px",
                      height: "28px",
                      padding: "2px 8px",
                      borderRadius: "8px",
                      ...FONTS.card_subDescripription,
                    }}
                  >
                    {item.type}
                  </span>
                </td>

                {/* requester */}
                <td className="py-3 px-3">
                  <div
                    style={{
                      ...FONTS.headers_description,
                      color: COLORS.grey,
                    }}
                  >
                    {item.requester}
                  </div>

                  <div
                    className="text-xs"
                    style={{
                      ...FONTS.large_card_subHeader3,
                      color: COLORS.grey,
                    }}
                  >
                    {item.email}
                  </div>
                </td>

                {/* org */}
                <td
                  className="py-3 px-3 whitespace-normal wrap-break-word max-w-[150px]"
                  style={{ ...FONTS.headers_description, color: COLORS.grey }}
                >
                  {item.organization}
                </td>

                {/* date */}
                <td
                  className="py-3 px-3 whitespace-nowrap"
                  style={{ ...FONTS.headers_description, color: COLORS.grey }}
                >
                  {item.requestDate}
                </td>

                {/* status */}
                <td className="py-3 px-3">
                  <span
                    className={`
                      flex items-center justify-center text-xs font-medium 
                      rounded-lg ${getStatusColor(item.status)}
                    `}
                    style={{
                      width: "97px",
                      height: "32px",
                      padding: "10px 12px",
                    }}
                  >
                    {item.status}
                  </span>
                </td>

                {/* handler */}
                <td
                  className="py-3 px-3 whitespace-nowrap"
                  style={{ ...FONTS.headers_description, color: COLORS.grey }}
                >
                  {item.handler}
                </td>

                {/* actions */}
                <td className="py-3 px-3">
                  <button className="p-2">
                    <img src={eyeImg} className="w-4 h-4 object-contain" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
