import { COLORS, FONTS } from "../../constant";
import plusImg from "../../assets/security/add.png";
import moreImg from "../../assets/security/vertical.png";

type Retention = {
  category: string;
  period: string;
  legal: string;
  regions: string[];
  handler: string;
  affected: string;
  nextRecords: string;
  status: "Active";
};

const retentions: Retention[] = [
  {
    category: "Employee Personal Data",
    period: "7 Years after employment termination",
    legal: "Tax & Labour Law Requirements",
    regions: ["EU", "US", "UK", "India"],
    handler: "Yes",
    affected: "45,678",
    nextRecords: "2025-06-15",
    status: "Active",
  },
  {
    category: "Payroll Records",
    period: "10 Years",
    legal: "Financial Regulations",
    regions: ["Global"],
    handler: "No",
    affected: "892,364",
    nextRecords: "2025-06-15",
    status: "Active",
  },
  {
    category: "Recruitment Data (Unsuccessful Candidates)",
    period: "6 Months",
    legal: "GDPR & Equal Employment Opportunity",
    regions: ["EU", "UK"],
    handler: "Yes",
    affected: "23,456",
    nextRecords: "2025-06-15",
    status: "Active",
  },
  {
    category: "Audit Logs",
    period: "2 Years",
    legal: "Security & Compliance Requirements",
    regions: ["Global"],
    handler: "Yes",
    affected: "5,678,912",
    nextRecords: "2025-06-15",
    status: "Active",
  },
  {
    category: "Health & Wellness Data",
    period: "3 Years after employment termination",
    legal: "HIPAA & Privacy Regulations",
    regions: ["US"],
    handler: "Yes",
    affected: "12,345",
    nextRecords: "2025-06-15",
    status: "Active",
  },
];

export default function DataRetentionPolicies() {
  return (
    <div
      className="
        rounded-lg shadow-md bg-white border border-gray-200 mt-6
        p-3 sm:p-4 md:p-6
        w-full overflow-hidden
      "
      style={{ boxShadow: "0px 4px 10px #0000001A" }}
    >
      {/* heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="max-w-full">
          <h2
            className="text-base sm:text-lg font-semibold"
            style={{ ...FONTS.card_headers, color: COLORS.grey }}
          >
            Data Retention Policies
          </h2>

          <p
            className="text-xs sm:text-sm text-gray-500 leading-normal"
            style={{ ...FONTS.headers_description, color: COLORS.grey }}
          >
            Manage Data Lifecycle And Retention Requirements Across Different
            Data Categories
          </p>
        </div>

        <button
          className="
            flex items-center justify-center
            bg-[#1D1D25] text-white rounded-lg
            w-full sm:w-[152px] h-11 sm:h-12
            gap-2 sm:gap-3 px-4 cursor-pointer
          "
        >
          <img src={plusImg} className="w-4 h-4 object-contain" />
          <span
            className="text-xs sm:text-sm whitespace-nowrap"
            style={{ ...FONTS.Table_Header, color: COLORS.white }}
          >
            Add Policy
          </span>
        </button>
      </div>

      {/* responsive scroll wrapper */}
      <div className="overflow-x-auto w-full">
        <table className="w-full min-w-[900px] text-sm border-collapse">
          <thead>
            <tr
              className="bg-[#F9F9F9] text-gray-600"
              style={{ ...FONTS.button_Text, color: COLORS.grey }}
            >
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Data Category
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Retention Period
              </th>
              <th className="py-3 px-4 text-left">Legal Basis</th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Regions
              </th>
              <th className="py-3 px-4 text-left">Handler</th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Affected Records
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Next Records
              </th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {retentions.map((item, i) => (
              <tr key={i} className="hover:bg-gray-50">
                {/* category */}
                <td
                  className="py-3 px-4 max-w-[180px] whitespace-normal wrap-break-word"
                  style={{ ...FONTS.headers_description, color: COLORS.grey }}
                >
                  {item.category}
                </td>

                {/* period */}
                <td
                  className="py-3 px-4 max-w-40 whitespace-normal wrap-break-word"
                  style={{ ...FONTS.headers_description, color: COLORS.grey }}
                >
                  {item.period}
                </td>

                {/* legal */}
                <td
                  className="py-3 px-4 max-w-40 whitespace-normal wrap-break-word"
                  style={{ ...FONTS.headers_description, color: COLORS.grey }}
                >
                  {item.legal}
                </td>

                {/* regions */}
                <td className="py-3 px-4">
                  <div
                    className="flex flex-wrap gap-2"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    {item.regions.map((r) => (
                      <span
                        key={r}
                        className="px-2 py-1 text-xs rounded-md bg-gray-100 text-gray-700 whitespace-nowrap"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </td>

                {/* handler */}
                <td className="py-3 px-4">
                  <span
                    className="flex items-center justify-center text-xs rounded w-[42px] h-7"
                    style={{
                      backgroundColor:
                        item.handler.toLowerCase() === "yes"
                          ? "#4C4C4C"
                          : "#4C4C4C0D",
                      color:
                        item.handler.toLowerCase() === "yes"
                          ? "#FFFFFF"
                          : "#000000",
                    }}
                  >
                    {item.handler}
                  </span>
                </td>

                {/* affected */}
                <td
                  className="py-3 px-4 whitespace-nowrap"
                  style={{ ...FONTS.headers_description, color: COLORS.grey }}
                >
                  {item.affected}
                </td>

                {/* next records */}
                <td
                  className="py-3 px-4 whitespace-nowrap"
                  style={{ ...FONTS.headers_description, color: COLORS.grey }}
                >
                  {item.nextRecords}
                </td>

                {/* status */}
                <td className="py-3 px-4">
                  <span
                    className="flex items-center justify-center text-xs rounded-md w-[65px] h-8"
                    style={{
                      backgroundColor: "#00A63E1A",
                      color: "#00A63E",
                      ...FONTS.large_card_subHeader1,
                    }}
                  >
                    {item.status}
                  </span>
                </td>

                {/* actions */}
                <td className="py-3 px-4 text-left">
                  <img
                    src={moreImg}
                    className="w-4 h-4 cursor-pointer"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
