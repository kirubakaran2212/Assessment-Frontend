import { COLORS, FONTS } from "../../constant";
import exportImg from "../../assets/security/upload.png";
import user from "../../assets/security/user1.png";
import earth from "../../assets/security/earth.png";
import bulding from "../../assets/security/bullding.png";
import score from "../../assets/security/score.png";
import moreImg from "../../assets/security/more.png";
import checkImg from "../../assets/security/tickk.png";

const certificates = [
  {
    title: "GDPR",
    subtitle: "General Data Protection Regulation",
    org: "Lean Security",
    region: "European Union",
    orgCount: 156,
    score: "98/100",
    status: "Renewal Due",
    statusColor: "bg-[#FE9A00]",

    certificateId: "GDPR-EU-2024-8847",
    issuedDate: "2024-01-15",
    expiry: "2025-12-01",
    certificationBody: "TUV SUD",
    auditor: "Alena Schmidt",
    nextAudit: "2024-12-15",
    autoRenew: "Enabled",
    findings: { critical: 0, high: 0, medium: 2, low: 5 },
    requirements: [
      "Data Subject Rights",
      "Consent Management",
      "Data Breach Notification",
      "Privacy by Design",
      "Data Protection Impact ",
    ],
  },
  {
    title: "ISO 27001",
    subtitle: "Information Security Management",
    org: "BIS Group",
    region: "United States",
    orgCount: 92,
    score: "95/100",
    status: "Active",
    statusColor: "bg-[#00A63E]",

    certificateId: "ISO-27001-US-9914",
    issuedDate: "2023-08-10",
    expiry: "2025-03-20",
    certificationBody: "BIS Certification Board",
    auditor: "John Anderson",
    nextAudit: "2025-02-10",
    autoRenew: "Enabled",
    findings: { critical: 0, high: 1, medium: 1, low: 3 },
    requirements: [
      "Risk Assessment",
      "Asset Management",
      "Access Control",
      "Cryptographic Controls",
      "Incident Response",
    ],
  },
  {
    title: "SOC 2 Type II",
    subtitle: "Security, Availability & Confidentiality",
    org: "SecureOps",
    region: "European Union",
    orgCount: 64,
    score: "92/100",
    status: "Active",
    statusColor: "bg-[#00A63E]",

    certificateId: "SOC2-II-EU-5901",
    issuedDate: "2024-02-14",
    expiry: "2025-05-24",
    certificationBody: "AICPA",
    auditor: "Sarah Williams",
    nextAudit: "2025-03-10",
    autoRenew: "Enabled",
    findings: { critical: 0, high: 0, medium: 1, low: 4 },
    requirements: [
      "Security Controls",
      "Availability Monitoring",
      "Confidentiality Compliance",
      "Change Management",
    ],
  },
  {
    title: "HIPAA",
    subtitle: "Health Insurance Portability & Accountability",
    org: "HIPAA Audit Group",
    region: "United States",
    orgCount: 47,
    score: "88/100",
    status: "Review Pending",
    statusColor: "bg-[#FE9A00]",

    certificateId: "HIPAA-US-7334",
    issuedDate: "2023-11-19",
    expiry: "2025-08-09",
    certificationBody: "HIPAA Compliance Board",
    auditor: "Dr. Michael Chase",
    nextAudit: "2025-06-12",
    autoRenew: "Disabled",
    findings: { critical: 1, high: 2, medium: 3, low: 2 },
    requirements: [
      "Patient Data Security",
      "Access Authorization",
      "Breach Procedures",
      "Audit Log Monitoring",
    ],
  },
];

const msPerDay = 1000 * 60 * 60 * 24;

const getDaysRemaining = (expiryISO: string) => {
  try {
    const now = new Date();
    const expiry = new Date(expiryISO);
    return Math.ceil((expiry.getTime() - now.getTime()) / msPerDay);
  } catch {
    return NaN;
  }
};

const expiryColorClass = (days: number) => {
  if (isNaN(days)) return "text-gray-500";
  if (days < 0) return "text-gray-400";
  if (days < 30) return "text-red-500";
  if (days <= 90) return "text-orange-500";
  return "text-green-600";
};

export default function CertificatesSection() {
  return (
    <div
      className="mt-6 bg-white p-4 sm:p-6 rounded-xl border border-gray-100"
      style={{ boxShadow: "0px 4px 10px #0000001A" }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2
            className="text-lg sm:text-xl font-semibold"
            style={{ ...FONTS.card_headers, color: COLORS.grey }}
          >
            Compliance Certificates
          </h2>
          <p
            className="text-sm sm:text-base text-gray-500 mt-1"
            style={{ ...FONTS.headers_description, color: COLORS.grey }}
          >
            Track and manage compliance across standards.
          </p>
        </div>

        <button
          className="flex items-center gap-2.5 px-4 py-3 w-full sm:w-[220px] h-12 bg-[#1D1D25] text-white rounded-lg text-sm cursor-pointer"
          style={{ ...FONTS.Table_Header, color: COLORS.white }}
        >
          <img
            src={exportImg}
            alt="upload"
            className="w-5 h-5 object-contain"
          />
          Upload Certificate
        </button>
      </div>

      {/* Cards */}
      <div className="mt-6 flex flex-col gap-6">
        {certificates.map((item, i) => {
          const days = getDaysRemaining(item.expiry);
          const daysText = isNaN(days)
            ? "—"
            : days < 0
            ? "Expired"
            : `${days} Days`;

          return (
            <div
              key={i}
              className="bg-white rounded-xl p-6 shadow-sm w-full transition-transform duration-200 border border-gray-100"
              style={{ boxShadow: "0px 4px 10px #0000001A" }}
            >
              {/* TOP */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-[10px] bg-[#EFF6FF] opacity-100 flex items-center justify-center shrink-0">
                    <img
                      src={user}
                      alt="user"
                      className="w-5 h-5 object-contain"
                    />
                  </div>

                  {/* Certificate Info */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 flex-wrap">
                      <h3
                        className="text-xl font-semibold"
                        style={{ ...FONTS.Table_Header, color: COLORS.grey }}
                      >
                        {item.title}
                      </h3>

                      {item.status && (
                        <span
                          className={`w-[100px] h-7 flex items-center justify-center px-2 ml-40 rounded-lg text-xs whitespace-nowrap ${
                            item.statusColor
                              ? item.statusColor
                              : "bg-[#1D1D250D]"
                          }`}
                          style={{ ...FONTS.chart_values, color: COLORS.white }}
                        >
                          {item.status ?? "Enabled"}
                        </span>
                      )}
                    </div>

                    <p
                      className="text-sm mt-1"
                      style={{
                        ...FONTS.headers_description,
                        color: COLORS.grey,
                      }}
                    >
                      {item.subtitle}
                    </p>

                    {/* Region, Org, Score */}
                    <div className="flex flex-wrap items-center gap-5 mt-3 text-sm text-gray-600">
                      <div
                        className="flex items-center gap-2"
                        style={{
                          ...FONTS.large_card_subHeader2,
                          color: COLORS.grey,
                        }}
                      >
                        <img
                          src={earth}
                          alt="region"
                          className="w-4 h-4 object-contain"
                        />
                        {item.region}
                      </div>

                      <div
                        className="flex items-center gap-2"
                        style={{ ...FONTS.chart_values, color: COLORS.grey }}
                      >
                        <img
                          src={bulding}
                          alt="organizations"
                          className="w-4 h-4 object-contain"
                        />
                        {item.orgCount} organizations
                      </div>

                      <div
                        className="flex items-center gap-2"
                        style={{ ...FONTS.chart_values, color: COLORS.grey }}
                      >
                        <img
                          src={score}
                          alt="score"
                          className="w-4 h-4 object-contain"
                        />
                        Score: {item.score}
                      </div>
                    </div>
                  </div>
                </div>

                {/* More Options */}
                <div className="w-10 h-10 bg-[#4C4C4C0D] rounded-lg flex items-center justify-center shrink-0">
                  <img
                    src={moreImg}
                    alt="more options"
                    className="w-5 h-5 object-contain"
                  />
                </div>
              </div>

              {/* DETAILS GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6 text-sm">
                {/* Certificate ID, Issued, Expiry, Days Remaining */}
                <div>
                  <p
                    className="text-gray-500"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Certificate ID
                  </p>
                  <p
                    className="font-semibold"
                    style={{
                      ...FONTS.large_card_description5,
                      color: COLORS.grey,
                    }}
                  >
                    {item.certificateId}
                  </p>
                </div>
                <div>
                  <p
                    className="text-gray-500"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Issued Date
                  </p>
                  <p
                    className="font-semibold"
                    style={{
                      ...FONTS.large_card_description5,
                      color: COLORS.grey,
                    }}
                  >
                    {item.issuedDate}
                  </p>
                </div>
                <div>
                  <p
                    className="text-gray-500"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Expiry Date
                  </p>
                  <p
                    className="font-semibold"
                    style={{
                      ...FONTS.large_card_description5,
                      color: COLORS.grey,
                    }}
                  >
                    {item.expiry}
                  </p>
                </div>
                <div>
                  <p
                    className="text-gray-500"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Days Remaining
                  </p>
                  <p
                    className={`font-semibold ${expiryColorClass(days)}`}
                    style={{ ...FONTS.Table_Header, color: COLORS.grey }}
                  >
                    {daysText}
                  </p>
                </div>
                <div>
                  <p
                    className="text-gray-500"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Certification Body
                  </p>
                  <p
                    className="font-medium"
                    style={{
                      ...FONTS.large_card_description5,
                      color: COLORS.grey,
                    }}
                  >
                    {item.certificationBody}
                  </p>
                </div>
                <div>
                  <p
                    className="text-gray-500"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Auditor
                  </p>
                  <p
                    className="font-medium"
                    style={{
                      ...FONTS.large_card_description5,
                      color: COLORS.grey,
                    }}
                  >
                    {item.auditor}
                  </p>
                </div>
                <div>
                  <p
                    className="text-gray-500"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Next Audit
                  </p>
                  <p
                    className="font-medium"
                    style={{
                      ...FONTS.large_card_description5,
                      color: COLORS.grey,
                    }}
                  >
                    {item.nextAudit}
                  </p>
                </div>
                <div>
                  <p
                    className="text-gray-500"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Auto Renew
                  </p>
                  <span
                    className={`w-[99px] h-8 flex items-center gap-2.5 px-4 py-2 rounded-lg text-xs ${
                      item.autoRenew === "Disabled"
                        ? "bg-[#1D1D250D] text-gray-500"
                        : "bg-black text-white"
                    }`}
                    style={{ ...FONTS.Table_Header }}
                  >
                    {item.autoRenew}
                  </span>
                </div>
              </div>

              {/* AUDIT FINDINGS */}
              <h4
                className="mt-6 font-semibold text-sm"
                style={{ ...FONTS.button_Text, color: COLORS.grey }}
              >
                Audit Findings
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3">
                <div className="bg-[#FEF2F2] p-4 rounded-lg text-center">
                  <p
                    className="text-[#E7000B] font-bold text-lg"
                    style={{ ...FONTS.Large_card_Button_text }}
                  >
                    {item.findings?.critical}
                  </p>
                  <p
                    className="text-xs text-gray-600"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Critical
                  </p>
                </div>
                <div className="bg-[#FFF7ED] p-4 rounded-lg text-center">
                  <p
                    className="text-[#F54900] font-bold text-lg"
                    style={{ ...FONTS.Large_card_Button_text }}
                  >
                    {item.findings?.high}
                  </p>
                  <p
                    className="text-xs text-gray-600"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    High
                  </p>
                </div>
                <div className="bg-[#FFFBEB] p-4 rounded-lg text-center">
                  <p
                    className="text-[#E17100] font-bold text-lg"
                    style={{ ...FONTS.Large_card_Button_text }}
                  >
                    {item.findings?.medium}
                  </p>
                  <p
                    className="text-xs text-gray-600"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Medium
                  </p>
                </div>
                <div className="bg-[#EFF6FF] p-4 rounded-lg text-center">
                  <p
                    className="text-[#155DFC] font-bold text-lg"
                    style={{ ...FONTS.Large_card_Button_text }}
                  >
                    {item.findings?.low}
                  </p>
                  <p
                    className="text-xs text-gray-600"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    Low
                  </p>
                </div>
              </div>

              {/* REQUIREMENTS */}
              <h4
                className="mt-6 font-semibold text-xs"
                style={{ ...FONTS.button_Text, color: COLORS.grey }}
              >
                Key Requirements
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mt-3">
                {item.requirements?.map((req, idx) => (
                  <span
                    key={idx}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs bg-[#4C4C4C0D] shadow-sm whitespace-nowrap"
                    style={{
                      ...FONTS.card_subDescripription,
                      color: COLORS.grey,
                    }}
                  >
                    <span className="w-4 h-4 flex items-center justify-center">
                      <img
                        src={checkImg}
                        alt="check"
                        className="w-full h-full object-contain"
                      />
                    </span>
                    {req}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
