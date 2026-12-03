import { COLORS, FONTS } from "../../constant";
import type { SummaryCardProps } from "../../Datatypes/auditDataTypes";



function SummaryCard({ label, value, sub, border, bg, valueColor }: SummaryCardProps) {
  return (
    <div
      className={`rounded-xl border ${border} ${bg} p-4 flex flex-col gap-1`}
    >
      <p style={{ ...FONTS.large_card_description1, color: COLORS.grey }}>
        {label}
      </p>

      <p
        className="text-xl font-semibold"
        style={{ ...FONTS.headers, color: valueColor }}
      >
        {value}
      </p>

      <p className="text-sm" style={{ ...FONTS.report_btn, color: COLORS.grey }}>
        {sub}
      </p>
    </div>
  );
}

export default function SummaryTopCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mt-6">

      <SummaryCard
        label="Modules"
        value="128"
        sub=""
        border="border-blue-300"
        bg="bg-blue-50"
        valueColor="#2563eb"         
      />

      <SummaryCard
        label="Avg Adoption"
        value="74%"
        sub=""
        border="border-green-300"
        bg="bg-green-50"
        valueColor="#16a34a"        
      />

      <SummaryCard
        label="Organizations"
        value="8,234"
        sub=""
        border="border-purple-300"
        bg="bg-purple-50"
        valueColor="#9333ea"         
      />

      <SummaryCard
        label="Total Users"
        value="5,114,914"
        sub=""
        border="border-orange-300"
        bg="bg-orange-50"
        valueColor="#ea580c"        
      />

      <SummaryCard
        label="Transactions"
        value="89.49M"
        sub=""
        border="border-pink-300"
        bg="bg-pink-50"
        valueColor="#db2777"         
      />

      <SummaryCard
        label="Satisfaction"
        value="4.4/5.0"
        sub=""
        border="border-red-300"
        bg="bg-red-50"
        valueColor="#dc2626"        
      />

    </div>
  );
}
