import  { useState } from 'react';
import { Cloud, HardDrive, Package, Search, Download, Calendar, CheckCircle,  MoreVertical, ChevronRight, CheckCircle2, Eye, Activity } from 'lucide-react';
import { TbLayoutList } from 'react-icons/tb';
import { COLORS, FONTS } from '../../constant';

const BackupData = () => {
//   const [activeTab, setActiveTab] = useState('backup-all');
  const [activeView, setActiveView] = useState('backup-history');

  const stats = [
    { icon:CheckCircle2, label: 'Total Storage', value: '2.4 TB', subtext: '1.8 TB Used', color: 'bg-purple-500' },
    { icon:Activity, label: 'Total Backups', value: '1297', subtext: '3 Since last', color: 'bg-blue-500' },
    { icon: TbLayoutList, label: 'Success Rate', value: '99.2%', progress: 99.2, rating: 4, color: 'bg-orange-500' },
    { icon: HardDrive , label: 'Last Backup', value: '2 Hours', subtext: 'Next Schedule: 12:00 AM', color: 'bg-green-500' }
  ];

  const backupHistory = [
    { id: 'BP-1971-714-331', type: 'Database', status: 'Completed', date: '8/26/1 9:15:03:00 AM', size: '81.3 GB', speed: '81 MB/S', duration: '1,384.53 M' },
    { id: 'BP-1971-1841-66', type: 'Document', status: 'Completed', date: '8/26/1 9:00 P, 1:00:00', size: '181.3 GB', speed: '52.3 GB', duration: '11,423.08 M' },
    { id: 'BP-1971-1841-5', type: 'Document', status: 'Completed', date: '8/26/1 9:18:19:00 AM', size: '181.3 GB', speed: '52.3 GB', duration: '2,150.51 M' },
    { id: 'BP-1971-1841-66', type: 'Database', status: 'Completed', date: '8/26/1 9:18 12:00:00', size: '181.3 GB', speed: '52 GB/S', duration: '597.43 M' },
    { id: 'BP-1971-1841-66', type: 'Database', status: 'Failed', date: '1/30/1 11:30:00:00 AM', size: '181.3 GB', speed: '52.3 GB', duration: '10,816.09 M' },
    { id: 'BP-1971-1841-66', type: 'Document', status: 'Completed', date: '8/26/1 9:18 12:00:00', size: '181.3 GB', speed: '52.3 GB', duration: '11,423.08 M' },
    { id: 'BP-1971-1841-66', type: 'Database', status: 'Scheduled', date: '1/30/1 9:18 12:00:00 AM', size: '181.3 GB', speed: '52.3 GB', duration: '9,051.96 M' }
  ];

  const schedules = [
    { name: 'Daily Full Backup', status: 'In-Progress', schedule: 'Every Day at 12:00 AM', size: '2Gb to 5.12Gb 00', nextRun: '8/26/1 12:00 AM' },
    { name: 'Weekly Full Archive', status: 'Scheduled', schedule: 'Every Sunday at 03:00 AM', size: '2Gb to 81 00:00 00', nextRun: '8/31/1 03:00 AM' },
    { name: 'Monthly Full Archive', status: 'Scheduled', schedule: 'Every Sunday at 03:00 AM', size: '2Gb to 81 00:00 00', nextRun: '9/1/1 03:00 AM' },
    { name: 'Hourly Transaction Log', status: 'Completed', schedule: 'Every Sunday at 03:00 AM', size: '2Gb to 81 00:00 00', nextRun: '8/26/1 10:00 AM' }
  ];

  const retentionPolicies = [
    { id: 'RC-2279-757-41', type: 'Database', period: '90 Days', before: '08 Days', after: '08', organization: '', status: '' },
    { id: 'RC-5213-789-RC', type: 'Document', period: '90 Days', before: '', after: '', organization: '', status: 'Default' },
    { id: 'RC-5213-789-RC', type: 'Database', period: '90 Days', before: '08 Days', after: 'Document', organization: '', status: '' },
    { id: 'RC-5213-789-RC', type: 'Document', period: '14 Days', before: '08 Days', after: 'Document', organization: 'Document', status: 'Default' }
  ];

  const storageAnalytics = [
    { name: 'Full Backup', size: 'Unlimited', progress: 13.1 },
    { name: 'Incremental', size: 'Unlimited', progress: 13.3 },
    { name: 'Archive', size: 'Unlimited', progress: 14.3 },
    { name: 'Transaction Logs', size: 'Unlimited', progress: 1.3 }
  ];

  const bottomStats = [
    { icon: Cloud, label: 'Cloud Storage', value: '1.8 TB', subtext: '+1.1 TB Since last',color: 'bg-purple-500'  },
    { icon: Package, label: 'Growth Rate', value: '+8.5%', subtext: 'vs Last Month',  color: 'bg-green-500' },
    { icon: HardDrive, label: 'Cost Efficiency', value: '$0.12', subtext: 'Per GB/Month',  color: 'bg-orange-500' }
  ];

  const getStatusColor = (status:any) => {
    switch(status) {
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'Failed': return 'bg-red-100 text-red-700';
      case 'Scheduled': return 'bg-blue-100 text-blue-700';
      case 'In-Progress': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeColor = (type:any) => {
    switch(type) {
      case 'Database': return 'bg-purple-100 text-purple-700';
      case 'Document': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-red-600" style={{...FONTS.chart_Header,color:COLORS.header_red}}>Data & Backup Management</h1>
            <p style={{...FONTS.card_sub,color:COLORS.grey}} className="text-sm text-gray-500 mt-1">Enterprise-grade backup & disaster recovery solution</p>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <button style={{...FONTS.chart_legend,color:COLORS.grey}} className="px-4 py-2 border cursor-pointer border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2">
              <Download size={16} />
              <span className="hidden sm:inline">Refresh Status</span>
            </button>
            <button className="px-4 py-2 border cursor-pointer border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2">
              <Calendar size={16} />
              <span style={{...FONTS.chart_legend,color:COLORS.grey}} className="hidden sm:inline">Export Logs</span>
            </button>
            <button className="px-4 py-2 bg-black cursor-pointer text-white rounded-lg text-sm font-medium hover:bg-gray-800 flex items-center gap-2">
              <Download size={16} />
              <span style={{...FONTS.chart_legend,color:COLORS.white}} className="hidden sm:inline">Run Backup Now</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, idx) => (
            <div 
                key={idx} 
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100"
            >

   
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className={`${stat.color} p-2.5 rounded-lg`}>
          <stat.icon className="text-white" size={20} />
        </div>
        <span style={{...FONTS.icontitle,color:COLORS.gray}} className="text-base font-medium text-gray-700">{stat.label}</span>
      </div>

      {stat.label === 'Success Rate' && (
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <span 
              key={i} 
              className={`text-lg ${i < (stat.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
            >
              ★  
            </span>
          ))}
        </div>
      )}
    </div>

    {/* VALUE + PROGRESS + SUBTEXT (SAME LINE) */}
    <div className="flex items-center justify-between gap-3">
      
      {/* VALUE */}
      <div style={{...FONTS.icontitle,color:COLORS.primary_black}} className="text-2xl font-bold text-gray-900 whitespace-nowrap">
        {stat.value}
      </div>

      {/* PROGRESS (Only for Success Rate) */}
      {stat.progress && (
        <div className="flex-1">
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className="bg-orange-500 h-1.5 rounded-full" 
              style={{ width: `${stat.progress}%` }}
            />
          </div>
        </div>
      )}

      {/* SUBTEXT */}
      {stat.subtext && (
        <div className="text-xs text-gray-500 whitespace-nowrap">
          {stat.subtext}
        </div>
      )}
    </div>

  </div>
))}

        </div>
 <div className="border-gray-200 overflow-x-auto">
  <nav className="flex min-w-max px-6 gap-4">
    {['Backup History', 'Schedules', 'Retention Policies', 'Storage Analytics'].map((tab) => (
      <button
        key={tab}
        onClick={() => setActiveView(tab.toLowerCase().replace(' ', '-'))} style={{...FONTS.card_headers1 }}
        className={`px-4 cursor-pointer py-2 text-sm font-medium rounded-lg ${
          activeView === tab.toLowerCase().replace(' ', '-')
            ? 'bg-[#1D1D25] text-white font-bold shadow'
            : 'bg-white text-gray-700 font-bold hover:bg-gray-50'
        }`}
      >
        {tab}
      </button>
    ))}
  </nav>
</div>


        <div className="bg-white rounded-xl shadow-sm border-gray-100 mb-6">
         

          <div className="p-6 mt-6">
      
            {activeView !== 'storage-analytics' && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                
              </div>
            )}

            {activeView === 'backup-history' && (
              <div className="overflow-x-auto -mx-6 px-6">
                <table className="w-full min-w-max">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tikect ID</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Type</th>
                       <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">status</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Start Time</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Duration</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Size</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Speed/S</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">verification</th>
                      <th className="py-3 px-4"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {backupHistory.map((item, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <span className="text-sm text-blue-600 font-medium">{item.id}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                            {item.type}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-sm text-gray-700">{item.status}</td>
                        <td className="py-4 px-4 text-sm text-gray-700">{item.date}</td>
                        <td className="py-4 px-4 text-sm text-gray-700">{item.size}</td>
                        <td className="py-4 px-4 text-sm text-gray-700">{item.speed}</td>
                        <td className="py-4 px-4 text-sm text-gray-700">{item.duration}</td>
                        <td className="py-4 px-4">
                          <div className="flex justify-center">
                            <button className="p-1.5 rounded-lg border border-green-200 bg-green-50 hover:bg-green-100">
                              <CheckCircle className="text-green-600" size={16} />
                            </button>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <Eye className="text-gray-400" size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeView === 'schedules' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Scheduled Backups</h3>
                  <button className="px-4 py-2 bg-black text-white  cursor-pointer rounded-lg text-sm font-medium hover:bg-gray-800">
                    Configure Schedule
                  </button>
                </div>
                {schedules.map((schedule, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-gray-900">{schedule.name}</h4>
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(schedule.status)}`}>
                            {schedule.status}
                          </span>
                          {schedule.status === 'In-Progress' && (
                            <div className="flex items-center gap-1">
                              <div className="w-8 h-1 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-yellow-500 rounded-full animate-pulse" style={{width: '60%'}}></div>
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                          <div>
                            <span className="text-gray-500">Schedule: </span>
                            <span className="text-gray-700 font-medium">{schedule.schedule}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Last Run: </span>
                            <span className="text-gray-700 font-medium">{schedule.size}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Next Run: </span>
                            <span className="text-blue-600 font-medium">{schedule.nextRun}</span>
                          </div>
                        </div>
                      </div>
                      <button className="self-end sm:self-center">
                        <ChevronRight className="text-gray-400" size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeView === 'retention-policies' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Retention Policies</h3>
                  <button className="px-4 py-2 bg-black cursor-pointer text-white rounded-lg text-sm font-medium hover:bg-gray-800">
                    Add Policy
                  </button>
                </div>
                <div className="overflow-x-auto -mx-6 px-6">
                  <table className="w-full min-w-max">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">ticket ID</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Type</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Retention Period</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Auto Delete</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Archive After</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Organization</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="py-3 px-4"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {retentionPolicies.map((policy, idx) => (
                        <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4">
                            <span className="text-sm text-blue-600 font-medium">{policy.id}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getTypeColor(policy.type)}`}>
                              {policy.type}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-gray-700">{policy.period}</td>
                          <td className="py-4 px-4 text-sm text-gray-700">{policy.before || '-'}</td>
                          <td className="py-4 px-4 text-sm text-gray-700">{policy.after || '-'}</td>
                          <td className="py-4 px-4 text-sm text-gray-700">{policy.organization || '-'}</td>
                          <td className="py-4 px-4">
                            {policy.status && (
                              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                                {policy.status}
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-4">
                            <button className="p-1 hover:bg-gray-100 rounded">
                              <MoreVertical className="text-gray-400" size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeView === 'storage-analytics' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Storage Distribution</h3>
                <div className="space-y-6">
                  {storageAnalytics.map((item, idx) => (
                    <div key={idx}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          <span className="text-sm text-gray-500">{item.size}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">{item.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-black h-2 rounded-full transition-all" style={{width: `${item.progress}%`}}></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                 {bottomStats.map((stat, idx) => (
  <div 
    key={idx} 
    className="bg-gray-50 rounded-lg p-4 border border-gray-200"
  >
    
    {/* ICON + LABEL SAME LINE */}
    <div className="flex items-center gap-3 mb-3">
      <div className={`${stat.color} p-2 rounded-lg`}>
        <stat.icon className="text-white" size={20} />
      </div>
      <span className="text-sm font-medium text-gray-700">
        {stat.label}
      </span>
    </div>

    {/* VALUE LEFT | SUBTEXT RIGHT */}
    <div className="flex items-center justify-between">
      <span className="text-2xl font-bold text-gray-900">
        {stat.value}
      </span>
      <span className="text-xs text-gray-500">
        {stat.subtext}
      </span>
    </div>

  </div>
))}

                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BackupData;