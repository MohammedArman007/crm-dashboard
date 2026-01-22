"use client";

import { useState } from "react";
import {
  Home,
  BarChart3,
  Users,
  FolderKanban,
  Settings,
  Bell,
  LogOut,
  Menu,
  X,
  Search,
  Plus,
  TrendingUp,
} from "lucide-react";

export default function Page() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");

  const leadStats = {
    total: "₹ 2,45,000",
    raw: 100,
    followUp: 100,
    qualified: 40,
  };

  const teamData = [
    { name: "Construction 3C", value: 85, color: "bg-red-400" },
    { name: "Brainwaves 18", value: 70, color: "bg-orange-400" },
    { name: "Quote Sent 25", value: 60, color: "bg-yellow-400" },
    { name: "Negotiation 15", value: 50, color: "bg-green-400" },
    { name: "Follow up 18", value: 40, color: "bg-teal-400" },
    { name: "Low level 20", value: 30, color: "bg-blue-400" },
    { name: "Unqualified 5", value: 20, color: "bg-purple-400" },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* SIDEBAR */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-gradient-to-b from-blue-900 to-blue-800 text-white transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 flex items-center justify-between border-b border-blue-700">
          {sidebarOpen && <h1 className="text-xl font-bold">CRM Pro</h1>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-blue-700 rounded-lg"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: "dashboard", icon: Home, label: "Dashboard" },
            { id: "sales", icon: BarChart3, label: "Sales" },
            { id: "projects", icon: FolderKanban, label: "Projects" },
            { id: "accounts", icon: Users, label: "Accounts" },
            { id: "admin", icon: Settings, label: "CRM Admin" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${
                activeTab === item.id
                  ? "bg-blue-700 shadow-lg"
                  : "hover:bg-blue-700/50"
              }`}
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-blue-700 space-y-2">
          <button className="w-full flex items-center gap-3 p-3 hover:bg-blue-700/50 rounded-lg">
            <Bell size={20} />
            {sidebarOpen && <span>Notifications</span>}
          </button>

          <button className="w-full flex items-center gap-3 p-3 hover:bg-red-600/50 rounded-lg">
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 overflow-y-auto">
        {/* TOP BAR */}
        <div className="bg-white border-b p-4 flex items-center justify-between sticky top-0 z-10">
          <div className="relative max-w-md w-full">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <button className="ml-4 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            <Plus size={18} /> Add Lead
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-6 space-y-6">
          {activeTab === "dashboard" && (
            <>
              <div>
                <h2 className="text-2xl font-bold">Total Leads</h2>
                <p className="text-3xl font-bold mt-1">{leadStats.total}</p>
                <div className="flex gap-2 text-green-600 mt-2">
                  <TrendingUp size={16} /> +8.65%
                </div>
              </div>

              {/* CARDS */}
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { title: "Raw Lead", value: leadStats.raw },
                  { title: "Follow Up", value: leadStats.followUp },
                  { title: "Qualified", value: leadStats.qualified },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="bg-yellow-50 border rounded-xl p-6 hover:shadow-lg transition"
                  >
                    <p className="text-sm">{card.title}</p>
                    <p className="text-3xl font-bold">{card.value}</p>
                  </div>
                ))}
              </div>

              {/* ANALYSIS */}
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow">
                  <h3 className="font-bold mb-4">Analysis</h3>
                  {teamData.map((item, i) => (
                    <div key={i} className="mb-3">
                      <div className="flex justify-between text-sm">
                        <span>{item.name}</span>
                        <span>{item.value}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded">
                        <div
                          className={`${item.color} h-full rounded`}
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* GAUGE */}
                <div className="bg-white p-6 rounded-xl shadow flex justify-center">
                  <div className="relative w-48 h-48">
                    <svg viewBox="0 0 100 100" className="-rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#eee"
                        strokeWidth="12"
                        fill="none"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#3b82f6"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray="251"
                        strokeDashoffset="63"
                        strokeLinecap="round"
                      />
                    </svg>

                    <div className="absolute inset-0 grid place-content-center">
                      <p className="text-4xl font-bold">78%</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* BAR CHART */}
              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="font-bold mb-4">Team Performance</h3>
                <div className="h-64 flex items-end gap-2">
                  {[65, 75, 85, 70, 80, 60, 90].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 rounded-t transition-all"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab !== "dashboard" && (
            <div className="text-2xl font-semibold capitalize">
              {activeTab} section coming soon 🚧
            </div>
          )}
        </div>
      </div>
    </div>
  );
}