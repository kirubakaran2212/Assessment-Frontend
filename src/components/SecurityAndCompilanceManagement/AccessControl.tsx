import { useState } from 'react';
import { AlertCircle, MoreVertical } from 'lucide-react';
import { COLORS, FONTS } from '../../constant';

const AccessControl = () => {
  const [sessions] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@acme.com',
      organization: 'Acme Corporation',
      role: 'HR Admin',
      device: 'Chrome 119 on Windows 11',
      location: 'New York, USA',
      ip: '192.168.1.105',
      loginTime: '2025-06-15 09:15:30',
      duration: '4h 52m',
      mfa: 'Verified',
      risk: 12
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'admin@techstart.com',
      organization: 'TechStart Inc',
      role: 'Super Admin',
      device: 'Safari 17 on MacOS Sonoma',
      location: 'San Francisco, USA',
      ip: '10.0.0.45',
      loginTime: '2025-06-15 06:35:15',
      duration: '4h 37m',
      mfa: 'Verified',
      risk: 8
    }
  ]);

  return (
    <div className="mt-8 rounded-lg shadow-[0px_0px_12px_0px_#0000001A] p-4 md:p-6 lg:p-8" style={{color: COLORS.grey}}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold  mb-2" style={{...FONTS.card_headers}}>
            Access Control & Role Policy Audit
          </h1>
          <p className="text-sm md:text-base"  style={{...FONTS.headers_description}}>
            Monitor User Access, Permissions, And Detect Policy Violations
          </p>
        </div>

        <div className=" rounded-lg p-4 mb-8 shadow-[0px_0px_15px_0px_#0000001A]
 flex items-start gap-3">
          <AlertCircle className="w-5 h-5  flex-shrink-0" />
          <p className="text-sm ">
            Monitoring <span className="font-semibold">847</span> active sessions across{' '}
            <span className="font-semibold">2,458</span>
          </p>
        </div>

        <div className="bg-white shadow-[0px_0px_15px_0px_#0000001A] rounded-lg overflow-hidden">

          <div className="hidden lg:block overflow-x-auto ">
            <table className="w-full ">
              <thead className="bg-gray-50 ">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{...FONTS.Table_Header2}}>
                    Users
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{...FONTS.Table_Header2}}>
                    Organization
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{...FONTS.Table_Header2}}>
                    Role
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{...FONTS.Table_Header2}}>
                    Device
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{...FONTS.Table_Header2}}>
                    Location
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{...FONTS.Table_Header2}}>
                    Login Time
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{...FONTS.Table_Header2}}>
                    Duration
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{...FONTS.Table_Header2}}>
                    MFA
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{...FONTS.Table_Header2}}>
                    Risk
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{...FONTS.Table_Header2}}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className=" "   style={{...FONTS.Table_Body}}>
                {sessions.map((session) => (
                  <tr key={session.id} className="transition-colors">
                    <td className="px-4 py-4">
                      <div>
                        <div className="font-medium ">{session.name}</div>
                        <div className="text-sm ">{session.email}</div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm ">
                      {session.organization}
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex px-3 py-1 text-xs font-medium rounded-md bg-gray-100  border border-gray-300">
                        {session.role}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm ">
                      {session.device}
                    </td>
                    <td className="px-4 py-4">
                      <div>
                        <div className="text-sm ">{session.location}</div>
                        <div className="text-xs ">{session.ip}</div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm ">
                      {session.loginTime}
                    </td>
                    <td className="px-4 py-4 text-sm ">
                      {session.duration}
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-md bg-green-100 text-green-700">
                        {session.mfa}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex px-2 py-1 text-green-600 text-sm font-semibold rounded`}>
                        {session.risk}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <button className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
                        <MoreVertical size={18} className="text-gray-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="lg:hidden">
            {sessions.map((session) => (
              <div key={session.id} className="p-4 border-b border-gray-200 last:border-b-0">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold ">{session.name}</h3>
                    <p className="text-sm ">{session.email}</p>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded-full flex items-center justify-center">
                      <div className="w-2 h-0.5 bg-gray-400 rotate-45"></div>
                    </div>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className=" block mb-1">Organization</span>
                    <span className="">{session.organization}</span>
                  </div>
                  <div>
                    <span className=" block mb-1">Role</span>
                    <span className="inline-flex px-2 py-1 text-xs font-medium rounded-md bg-gray-100  border border-gray-300">
                      {session.role}
                    </span>
                  </div>
                  <div>
                    <span className=" block mb-1">Device</span>
                    <span className="">{session.device}</span>
                  </div>
                  <div>
                    <span className=" block mb-1">Location</span>
                    <span className=" block">{session.location}</span>
                    <span className="text-xs ">{session.ip}</span>
                  </div>
                  <div>
                    <span className=" block mb-1">Login Time</span>
                    <span className="">{session.loginTime}</span>
                  </div>
                  <div>
                    <span className=" block mb-1">Duration</span>
                    <span className="">{session.duration}</span>
                  </div>
                  <div>
                    <span className=" block mb-1">MFA</span>
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-md bg-green-100 text-green-700">
                      {session.mfa}
                    </span>
                  </div>
                  <div>
                    <span className=" block mb-1">Risk</span>
                    <span className={`inline-flex px-2 py-1 'text-green-600' text-sm font-semibold rounded`}>
                      {session.risk}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessControl;