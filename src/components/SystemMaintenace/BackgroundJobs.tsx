import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import { COLORS, FONTS } from '../../constant';
import { FiPlus } from "react-icons/fi";


const BackgroundJobs = () => {
  const [jobs] = useState([
    {
      id: 1,
      name: 'Daily Payroll Processing',
      description: 'Automated daily payroll calculation and processing',
      timestamp: 'Daily at 2:00 AM',
      eventType: 'Running',
      action: '2024-11-10 02:00:15',
      organization: '2024-11-11 02:00:00',
      completion: 70
        },
    {
      id: 2,
      name: 'Attendance Auto-Checkout',
      description: 'Automatically mark missing checkouts at end of day',
      timestamp: 'Daily at 12:00 AM',
      eventType: 'Idle',
      action: '2024-11-10 00:00:05',
      organization: '2024-11-11 00:00:00',
      completion: 90
    },
    {
      id: 3,
      name: 'Leave Balance Sync',
      description: 'Synchronize leave balances across all systems',
      timestamp: 'Weekly on Sunday at 4:00 AM',
      eventType: 'Idle',
      action: '2024-11-10 04:00:22',
      organization: '2024-11-17 04:00:00',
      completion: 98.5
    },
    {
      id: 4,
      name: 'Performance Review Reminders',
      description: 'Send reminder notifications for pending performance reviews',
      timestamp: 'Weekly on Monday at 9:00 AM',
      eventType: 'Idle',
      action: '2024-11-11 09:00:00',
      organization: '2024-11-18 09:00:00',
      completion: 98.5
    },
    {
      id: 5,
      name: 'Database Cleanup',
      description: 'Remove expired temporary data and optimize tables',
      timestamp: 'Monthly on 1st at 3:00 AM',
      eventType: 'Failed',
      action: '2024-11-01 03:00:10',
      organization: '2024-12-01 03:00:00',
      completion: 98.5
    },
    {
      id: 6,
      name: 'Email Digest Generation',
      description: 'Generate and send daily email digests to users',
      timestamp: 'Daily at 8:00 AM',
      eventType: 'Idle',
      action: '2024-11-10 08:00:03',
      organization: '2024-11-11 08:00:00',
      completion: 20
    },
    {
      id: 7,
      name: 'Contract Expiry Alerts',
      description: 'Check and notify about expiring employee contracts',
      timestamp: 'Daily at 10:00 AM',
      eventType: 'Idle',
      action: '2024-11-10 10:00:08',
      organization: '2024-11-11 10:00:00',
      completion: 98.5
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Running':
        return 'bg-blue-100 text-blue-700';
      case 'Failed':
        return 'bg-red-100 text-red-700';
      case 'Idle':
        return 'bg-gray-100 ';
      default:
        return 'bg-gray-100 ';
    }
  };

  return (
    <div className="min-h-screen  p-4 md:p-6" style={{color: COLORS.grey}}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold "  style={{...FONTS.card_headers}}>Background Jobs & Scheduled Tasks</h1>
              <p className="text-sm  mt-1" style={{...FONTS.card_subDescripription}}>Automated Processes And Their Execution Status</p>
            </div>
            <button className=" text-white px-4 py-2 rounded-lg cursor-pointer transition-colors flex items-center justify-center gap-2 w-full md:w-auto"
            style={{background: COLORS.button_black}}>
              <FiPlus />
              Create Job
            </button>
          </div>
        </div>

      
        <div className="hidden lg:block bg-white rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 "
              >
                <tr >
                  <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider" style={{...FONTS.Table_Header2}}>Job Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider" style={{...FONTS.Table_Header2}}>Timestamp</th>
                  <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider" style={{...FONTS.Table_Header2}}>Event Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider" style={{...FONTS.Table_Header2}}>Action</th>
                  <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider" style={{...FONTS.Table_Header2}}>Organization</th>
                  <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider" style={{...FONTS.Table_Header2}}>Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider" style={{...FONTS.Table_Header2}}>Action</th>
                </tr>
              </thead>
              <tbody className="bg-white  divide-gray-200"
              style={{...FONTS.Table_Body}}>
                {jobs.map((job) => (
                  <tr key={job.id} className="transition-colors">
                    <td className="px-8 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium ">{job.name}</span>
                        <span className="text-xs " style={{...FONTS.Table_Body3}}>{job.description}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm ">{job.timestamp}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(job.eventType)}`}>
                        {job.eventType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm ">{job.action}</td>
                    <td className="px-6 py-4 text-sm ">{job.organization}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[80px]">
                          <div 
                            className=" h-2 rounded-full" 
                            style={{ width: `${job.completion}%`, background: COLORS.grey }}
                          />
                        </div>
                        <span className="text-xs ">{job.completion}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button className=" hover: flex items-center gap-1 text-sm">
                        <Eye size={16} />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white rounded-lg shadow p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-sm font-semibold ">{job.name}</h3>
                  <p className="text-xs  mt-1">{job.description}</p>
                </div>
                <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap ${getStatusColor(job.eventType)}`}>
                  {job.eventType}
                </span>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="">Schedule:</span>
                  <span className=" text-right">{job.timestamp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="">Last Run:</span>
                  <span className="">{job.action}</span>
                </div>
                <div className="flex justify-between">
                  <span className="">Next Run:</span>
                  <span className="">{job.organization}</span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="">Progress:</span>
                  <div className="flex items-center gap-2 flex-1 ml-4">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gray-800 h-2 rounded-full" 
                        style={{ width: `${job.completion}%` }}
                      />
                    </div>
                    <span className="text-xs ">{job.completion}%</span>
                  </div>
                </div>
              </div>
              
              <button className="mt-3 w-full text-center py-2 text-sm  hover: font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                <Eye size={16} />
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BackgroundJobs;