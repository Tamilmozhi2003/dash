import React, { useState, useEffect } from 'react';
import { fetchDashboardData } from '../data/mockData';
import { MdDashboard, MdPeople, MdWork, MdBusiness, MdInsertChart, MdNotifications, MdSearch, MdMenu } from 'react-icons/md';

const Home = () => {
  const [selectedYear, setSelectedYear] = useState('2023-2024');
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    fetchDashboardData(selectedYear).then((data) => {
      if (isMounted) {
        setDashboardData(data);
        setIsLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, [selectedYear]);

  if (isLoading || !dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600 font-medium">
        Loading placement dashboard...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800 overflow-x-hidden relative">
      
      {/* ---------------- SIDEBAR ---------------- */}
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-20 lg:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      <aside className={`fixed inset-y-0 left-0 bg-white shadow-xl w-64 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 z-30 flex flex-col`}>
        <div className="p-6 text-2xl font-bold text-blue-600 border-b border-slate-100 flex items-center gap-2">
          <MdDashboard /> Placement
        </div>
        <nav className="p-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl font-medium"><MdDashboard /> Dashboard</a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-xl font-medium"><MdPeople /> Students</a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-xl font-medium"><MdBusiness /> Companies</a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-xl font-medium"><MdWork /> Drives</a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-xl font-medium"><MdInsertChart /> Reports</a>
        </nav>
      </aside>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <main className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        
        {/* NAVBAR */}
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 lg:px-8 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
              <MdMenu size={24} />
            </button>
            <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-full">
              <MdSearch className="text-slate-400 mr-2" />
              <input type="text" placeholder="Search..." className="bg-transparent outline-none text-sm w-64" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <select 
              value={selectedYear} 
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="2023-2024">2023-2024</option>
              <option value="2022-2023">2022-2023</option>
            </select>
            <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full">
              <MdNotifications size={24} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">A</div>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <div className="p-4 lg:p-8 overflow-y-auto flex-1">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-800">Placement Overview</h1>
            <p className="text-slate-500 text-sm">Summary for academic year {selectedYear}</p>
          </div>

          {/* 1. Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6 mb-8">
            {dashboardData.stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 transition-shadow hover:shadow-md">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${stat.colorClass}`}>
                    <stat.icon />
                  </div>
                  <span className={`text-sm font-semibold px-2 py-1 rounded-md ${stat.growth.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {stat.growth}
                  </span>
                </div>
                <h3 className="text-slate-500 text-sm font-medium">{stat.title}</h3>
                <p className="text-2xl font-bold text-slate-800 mt-1">{stat.count}</p>
              </div>
            ))}
          </div>

          {/* 2. Charts (Simplified with HTML/CSS) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            
            {/* Pipeline Progress Bars */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold mb-6 text-slate-800">Placement Pipeline</h3>
              <div className="space-y-5">
                {dashboardData.pipeline.map((item, i) => {
                  const maxVal = dashboardData.pipeline[0].value;
                  const percentage = Math.round((item.value / maxVal) * 100);
                  return (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-slate-700">{item.name}</span>
                        <span className="font-bold text-slate-900">{item.value} <span className="text-slate-400 font-normal">({percentage}%)</span></span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2.5">
                        <div 
                          className="h-2.5 rounded-full transition-all duration-1000" 
                          style={{ width: `${percentage}%`, backgroundColor: item.fill }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Placement Rate Circle */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
              <h3 className="text-lg font-bold mb-6 text-slate-800">Placement Rate</h3>
              <div className="flex-1 flex items-center justify-center">
                <div className="w-56 h-56 rounded-full border-[16px] border-slate-100 flex items-center justify-center relative shadow-inner">
                  {/* Pseudo-border for filled portion (approximation for simple CSS) */}
                  <div className="absolute inset-0 border-[16px] border-green-500 rounded-full opacity-90" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 60%, 0 60%)' }}></div>
                  <div className="text-center z-10">
                    <div className="text-4xl font-extrabold text-slate-800">{dashboardData.placementPercentage}</div>
                    <div className="text-sm font-medium text-slate-500 mt-1">Total Placed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Tables and Lists */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Hiring Companies Table */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col w-full overflow-hidden">
              <h3 className="text-lg font-bold mb-6 text-slate-800">Top Hiring Companies</h3>
              <div className="overflow-x-auto -mx-6 px-6 pb-2 w-[calc(100%+3rem)]">
                <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="text-slate-500 text-sm border-b border-slate-200">
                    <th className="pb-4 font-semibold uppercase tracking-wider">Company</th>
                    <th className="pb-4 font-semibold uppercase tracking-wider text-center">Hired</th>
                    <th className="pb-4 font-semibold uppercase tracking-wider text-center">Open Jobs</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.companies.map((company, i) => (
                    <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg shadow-sm">
                          {company.logo}
                        </div>
                        <span className="font-semibold text-slate-700">{company.name}</span>
                      </td>
                      <td className="py-4 text-center">
                        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                          {company.hired}
                        </span>
                      </td>
                      <td className="py-4 text-center">
                        <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                          {company.openJobs}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>

            {/* Recent Activities List */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold mb-6 text-slate-800">Recent Activities</h3>
              <div className="space-y-6">
                {dashboardData.activities.slice(0, 6).map((activity, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 mt-1 rounded-full shadow-sm ${
                        activity.status === 'Selected' ? 'bg-green-500' : 
                        activity.status === 'Rejected' ? 'bg-red-500' : 
                        activity.status === 'Joined' ? 'bg-teal-500' : 'bg-blue-500'
                      }`}></div>
                      {i !== 5 && <div className="w-px h-full bg-slate-200 mt-2"></div>}
                    </div>
                    <div className="pb-2">
                      <p className="text-sm text-slate-700">
                        <span className="font-bold text-slate-900">{activity.name}</span> was{' '}
                        <span className="font-semibold">{activity.status.toLowerCase()}</span> by{' '}
                        <span className="font-bold text-blue-600">{activity.company}</span>
                      </p>
                      <p className="text-xs text-slate-400 mt-1 font-medium">{activity.time} • {activity.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
