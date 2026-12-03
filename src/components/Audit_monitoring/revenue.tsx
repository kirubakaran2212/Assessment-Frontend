import filter from  "../../assets/Audit/filter.png"
import { COLORS, FONTS } from "../../constant";

export default function RevenueTrends() {
  const data = [
    { month: "Jun", revenue: 2400000 },
    { month: "Jul", revenue: 2550000 },
    { month: "Aug", revenue: 2650000 },
    { month: "Sep", revenue: 2750000 },
    { month: "Oct", revenue: 2900000 },
    { month: "Nov", revenue: 3050000 },
  ];

  const maxValue = Math.max(...data.map((d) => d.revenue));
  const minValue = 0;
  const range = maxValue - minValue;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className=" md:text-xl "style = {{...FONTS.card_headers,color:COLORS.grey}}>Revenue Trends</h2>
          <p className=" mt-1"style = {{...FONTS.headers_description,color:COLORS.grey}}>6-Month revenue, growth, and churn analysis</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-1.5 shadow-md rounded-md rounded  transition"style = {{...FONTS.headers_description,color:COLORS.grey}}>
         <img src={filter} className="w-4 h-4" />
          Filter
        </button>
      </div>

      <div className="mt-8 mb-6">
        <div className="flex gap-4">
      
          <div className="flex flex-col items-end justify-between h-64 md:h-80 w-16 md:w-20  text-gray-500 pr-3 font-medium" style = {{...FONTS.headers_description,color:COLORS.grey}}>
            <span>3,00,000</span>
            <span>2,25,000</span>
            <span>1,50,000</span>
            <span>75,000</span>
            <span>0</span>
          </div>

         
          <div className="flex-1 flex items-end justify-around h-64 md:h-80 border-b border-gray-300">
            {data.map((item, idx) => {
              const heightPercent = ((item.revenue - minValue) / range) * 100;
              return (
                <div key={idx} className="flex items-end h-full w-full max-w-[60px]">
                  <div
                    className="w-full bg-orange-400 rounded-t-md"
                    style={{ height: `${heightPercent}%` }}
                  ></div>
                </div>
              );
            })}
          </div>
        </div>

      
        <div className="flex gap-4 mt-2">
          <div className="w-16 md:w-20"></div>
          <div className="flex-1 flex justify-around">
            {data.map((item, idx) => (
              <div key={idx} className="flex-1 text-center">
                <span className="text-sm text-gray-600 font-medium"style = {{...FONTS.headers_description,color:COLORS.grey}}>{item.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 mb-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-red-500"style = {{...FONTS.Table_Body}}>Churn Rate (%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-blue-500" style = {{...FONTS.Table_Body}}>New Subscriptions</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-teal-500"></div>
          <span className="text-teal-500"style = {{...FONTS.Table_Body}}>Revenue ($)</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200 mb-22">
        <div className="text-center shadow-md rounded-md mt-14">
          <p className=" mb-1"style = {{...FONTS.card_subDescripription,color:COLORS.grey}}>Avg Growth    <span className="text-lg font-semibold text-purple-600">+3.4%</span></p>
        </div>
        <div className="text-center shadow-md rounded-md mt-14">
          <p className="mb-1"style = {{...FONTS.card_subDescripription,color:COLORS.grey}}>Total New   <span className="text-lg font-semibold text-green-900">140</span></p>
        </div>
        <div className="text-center shadow-md rounded-md mt-14">
          <p className=" mb-1"style = {{...FONTS.card_subDescripription,color:COLORS.grey}}>Avg Churn  <span className="text-lg font-semibold text-red-500">2.5%</span></p>
        </div>
      </div>
    </div>
  );
}