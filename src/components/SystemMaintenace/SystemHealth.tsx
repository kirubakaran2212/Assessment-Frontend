import React, { useState } from 'react';
import { COLORS, FONTS } from '../../constant';
import icon1 from "../../assets/system_maintenance/element-1.png";
import icon2 from "../../assets/system_maintenance/element-2.png";
import icon3 from "../../assets/system_maintenance/element-3.png";
import icon4 from "../../assets/system_maintenance/element-4.png";

const SystemHealth = () => {
  const [metrics] = useState([
    {
      id: 1,
      title: 'CPU Usage',
      value: '32%',
      icon: icon1,
      color: 'bg-blue-500',
      progressValue: 32,
   
      details: 'Click for Detailed Metrics'
    },
    {
      id: 2,
      title: 'Memory Usage',
      value: '68%',
      icon: icon2,
      color: 'bg-green-500',
      progressValue: 68,
     
      details: 'Click for Detailed Metrics'
    },
    {
      id: 3,
      title: 'Disk Usage',
      value: '45%',
      icon: icon3,
      color: 'bg-purple-500',
      progressValue: 45,
 
      details: 'Click for Detailed Metrics'
    },
    {
      id: 4,
      title: 'Network Traffic',
      value: '390 Mbps',
      icon:icon4,
      color: 'bg-cyan-500',
      progressValue: 75,
    
      details: 'Inbound: 234 Mbps',
      details2: 'Outbound: 156 Mbps',
      showSubDetails: true
    },
    {
      id: 5,
      title: 'Active Connections',
      value: '2,458',
      icon: icon2,
      color: 'bg-pink-500',
      progressValue: 60,
      
      details: 'Avg Response: 145ms',
      showSubDetails: true
    },
    {
      id: 6,
      title: 'System Uptime',
      value: '99.98%',
      icon: icon1,
      color: 'bg-pink-600',
      progressValue: 99.98,
     
      details: '247 Days Continuous',
      showSubDetails: true
    }
  ]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6"
    style={{color: COLORS.grey}}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className=" font-semibold " style={{...FONTS.card_headers}}>System Health</h1>
          <p className="  mt-1" style={{...FONTS.card_subDescripription}}>Real-time system performance metrics and status</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 cursor-pointer"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div >
                   <img src={metric.icon} alt="" className='shadow-[0px_10px_15px_-3px_#0000001A]
'/>
                  </div>
                  <div className="flex-1 ml-5">
                    <p className="text-sm  mb-1" style={{...FONTS.headers_description}}>{metric.title}</p>
                    <h3 className="text-3xl font-bold " style={{...FONTS.card_Values}}>{metric.value}</h3>
                  </div>
                  
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={` h-2 rounded-full transition-all duration-300`}
                      style={{ width: `${metric.progressValue}%`, background: COLORS.grey}}
                    />
                  </div>
                </div>

                {/* Details */}
                {metric.showSubDetails ? (
                  <div className="flex items-center justify-between text-xs ">
                    <span style={{ ...FONTS.description_title }} >{metric.details}</span>
                    {metric.details2 && <span>{metric.details2}</span>}
                  </div>
                ) : (
                  <p className="text-xs ">{metric.details}</p>
                )}
              </div>
            );
          })}
        </div>

       
      </div>
    </div>
  );
};

export default SystemHealth;