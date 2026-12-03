
import { Eye } from "lucide-react";
import { COLORS, FONTS } from "../../constant";
import edit from "../../assets/featurenconfig/edit.png";


const brandingData = [
  {
    id: 1,
    name: "Acme Corporation",
    subtitle: "Custom Branding Configuration",
    primaryColor: "#2563EB",
    primaryColorHex: "#2563EB",
    secondaryColor: "#10B981",
    secondaryColorHex: "#10B981",
    companyLogo: "https://example.com/logo.png",
    customDomain: "hrms.company.com"
  },
  {
    id: 2,
    name: "Global Solutions",
    subtitle: "Custom Branding Configuration",
    primaryColor: "#2563EB",
    primaryColorHex: "#2563EB",
    secondaryColor: "#10B981",
    secondaryColorHex: "#10B981",
    companyLogo: "https://example.com/logo.png",
    customDomain: "hrms.company.com"
  }
];

function BrandingConfiguration() {
  return (
    <div className="w-full  min-h-screen p-2 ">
      {/* Grid of Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2  gap-6">
        {brandingData.map((brand) => (
          <div
            key={brand.id}
            className="bg-white rounded-lg shadow-[0_0_12px_0_rgba(0,0,0,0.07)]  p-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="mb-1" style={{ ...FONTS.Table_Body_2, color: COLORS.gray }}>
                  {brand.name}
                </h3>
                <p style={{ ...FONTS.normal_text, color: COLORS.gray }}>{brand.subtitle}</p>
              </div>
              
             <button className="flex items-center gap-2 border border-[#4C4C4C1A] px-3 py-2 rounded-lg text-sm">
                    <img src={edit} alt="edit" className="h-5 w-5" />
                    Edit
                  </button>
            </div>

            {/* Primary Color */}
            <div className="mb-4">
              <label className="mb-2 block" style={{...FONTS.subtitle_small,color:COLORS.heading_text}}>
                Primary Color
              </label>
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl "
                  style={{ backgroundColor: brand.primaryColor }}
                />
                <div className="flex-1 bg-gray-50 rounded-md px-3 py-2.5 text-sm text-gray-700">
                  {brand.primaryColorHex}
                </div>
              </div>
            </div>

            {/* Secondary Color */}
            <div className="mb-4">
              <label className="mb-2 block"  style={{...FONTS.subtitle_small,color:COLORS.heading_text}}>
                Secondary Color
              </label>
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl "
                  style={{ backgroundColor: brand.secondaryColor }}
                />
                <div className="flex-1 bg-gray-50 rounded-md px-3 py-2.5 text-sm text-gray-700 ">
                  {brand.secondaryColorHex}
                </div>
              </div>
            </div>

            {/* Company Logo */}
            <div className="mb-4">
              <label className="mb-2 block" style={{...FONTS.subtitle_small,color:COLORS.heading_text}}>
                Company Logo
              </label>
              <div className="bg-gray-50 rounded-md px-3 py-2.5 text-sm text-gray-700">
                {brand.companyLogo}
              </div>
            </div>

            {/* Custom Domain */}
            <div className="mb-5">
              <label className=" mb-2 block" style={{...FONTS.subtitle_small,color:COLORS.heading_text}}>
                Custom Domain
              </label>
              <div className="bg-gray-50 rounded-md px-3 py-2.5 text-sm text-gray-700">
                {brand.customDomain}
              </div>
            </div>

            {/* Preview Button */}
            <button style={{background:COLORS.primary_black}} className="w-full text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
              <Eye size={18} />
              <span className="font-medium">Preview Branding</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrandingConfiguration;