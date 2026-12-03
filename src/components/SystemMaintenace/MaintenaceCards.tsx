import React from "react";
import icon1 from "../../assets/system_maintenance/element-1.png";
import icon2 from "../../assets/system_maintenance/element-2.png";
import icon3 from "../../assets/system_maintenance/element-3.png";
import icon4 from "../../assets/system_maintenance/element-4.png";
import { COLORS, FONTS } from "../../constant";

const MaintenanceCards = () => {
  const cardData = [
    {
      title: "System Status",
      value: "Healthy",
      description: "Uptime",
      icon: icon1,
      progress: null,
    },
    {
      title: "CPU Usage",
      value: "32%",
      description: "",
      icon: icon2,
      progress: 32,
    },
    {
      title: "Memory Usage",
      value: "68%",
      description: "",
      icon: icon3,
      progress: 68,
    },
    {
      title: "Storage Used",
      value: "45%",
      description: "22GB / 500GB",
      icon: icon4,
      progress: null,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full"
    style={{color: COLORS.grey}}>

      {cardData.map((data, index) => (
        <div
          key={index}
          className="shadow-[0px_0px_12px_0px_#0000001A] bg-white p-5 rounded-xl"
        >

          <div className="flex items-center gap-4">
            <img src={data.icon} className="w-10 h-10" alt="" />
            <p style={{...FONTS.icontitle,color:COLORS.gray}}>{data.title}</p>

          </div>

          <div className="flex justify-between items-center mt-5">
            <p style={{...FONTS.Large_card_Numbers,color:COLORS.primary_black}}
              className="flex">{data.value} 
                {data.progress !== null && (
                <div className="w-16 h-2 bg-gray-200 rounded-full mt-5 ml-2">
                  <div
                    className="h-2 bg-[#4C4C4C] rounded-full transition-all duration-700"
                    style={{ width: `${data.progress}%` }}
                  ></div>
                </div>
              )}</p>
            <p style={{...FONTS.Tab,color:COLORS.gray}}>{data.progress ? data.progress : data.description} </p>

          </div>



        </div>
      ))}
    </div>
  );
};

export default MaintenanceCards;
