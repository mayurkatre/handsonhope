"use client";

import { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { initializeData, getData, saveData } from "../../utils/localStorage";
import { 
  Users, 
  Target, 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  PieChart, 
  BarChart3,
  Plus,
  Edit,
  Trash2
} from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    kidsHelped: 0,
    fundsRaised: 0,
    activeNeeds: 0,
    volunteers: 0
  });
  
  const [donations, setDonations] = useState([]);
  const [needs, setNeeds] = useState([]);
  const [events, setEvents] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const loadData = async () => {
      await initializeData();
      const statsData = getData("STATS") || {};
      const donationsData = getData("DONATIONS") || [];
      const needsData = getData("NEEDS") || [];
      const eventsData = getData("EVENTS") || [];
      
      setStats(statsData);
      setDonations(donationsData);
      setNeeds(needsData);
      setEvents(eventsData);
    };
    loadData();
  }, []);

  // Calculate charts data
  const donationTrendData = donations.slice(-7).map(donation => ({
    date: new Date(donation.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    amount: donation.amount
  }));

  const needProgressData = needs.map(need => ({
    title: need.title,
    progress: Math.min(100, Math.round((need.currentAmount / need.targetAmount) * 100))
  })).slice(0, 5);

  const categoryData = needs.reduce((acc, need) => {
    acc[need.category] = (acc[need.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0E6BA8] to-[#0d5c91] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
                Admin Dashboard
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                Manage donations, needs, events, and track your organization's impact.
              </p>
            </div>
            <div className="mt-6 md:mt-0">
              <button className="inline-flex items-center px-6 py-3 text-base font-medium text-[#0E6BA8] bg-white hover:bg-gray-50 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0E6BA8]">
                <Plus className="w-5 h-5 mr-2" />
                Add New Item
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {[
              { id: "overview", label: "Overview", icon: PieChart },
              { id: "donations", label: "Donations", icon: DollarSign },
              { id: "needs", label: "Needs", icon: Target },
              { id: "events", label: "Events", icon: Calendar },
              { id: "volunteers", label: "Volunteers", icon: Users }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                    activeTab === tab.id
                      ? "border-[#0E6BA8] text-[#0E6BA8]"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#0E6BA8] bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-[#0E6BA8]" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Kids Helped</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.kidsHelped || 0}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#0E6BA8] bg-opacity-10 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-[#0E6BA8]" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Funds Raised</p>
                      <p className="text-2xl font-bold text-gray-900">
                        ${(stats.fundsRaised || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#0E6BA8] bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Target className="w-6 h-6 text-[#0E6BA8]" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Active Needs</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.activeNeeds || 0}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#0E6BA8] bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-[#0E6BA8]" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Volunteers</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.volunteers || 0}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Donation Trend Chart */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-[#0E6BA8]" />
                    Recent Donations
                  </h3>
                  <div className="h-64 flex items-end space-x-2">
                    {donationTrendData.map((item, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div 
                          className="w-full bg-[#0E6BA8] rounded-t hover:bg-[#0d5c91] transition-colors duration-200"
                          style={{ height: `${Math.max(10, (item.amount / Math.max(...donationTrendData.map(d => d.amount))) * 100)}%` }}
                        ></div>
                        <div className="text-xs text-gray-500 mt-2 text-center">
                          {item.date}
                        </div>
                        <div className="text-xs font-medium text-gray-900 mt-1">
                          ${item.amount}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Need Progress Chart */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-[#0E6BA8]" />
                    Top Needs Progress
                  </h3>
                  <div className="space-y-4">
                    {needProgressData.map((need, index) => (
                      <div key={index}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-gray-900 truncate">{need.title}</span>
                          <span className="text-gray-600">{need.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[#0E6BA8] h-2 rounded-full" 
                            style={{ width: `${need.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Category Breakdown */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Needs by Category</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {Object.entries(categoryData).map(([category, count]) => (
                    <div key={category} className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-[#0E6BA8]">{count}</div>
                      <div className="text-sm text-gray-600 mt-1">{category}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {/* Donations Tab */}
          {activeTab === "donations" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between">
                <h2 className="text-xl font-bold text-gray-900">Donation History</h2>
                <div className="mt-3 md:mt-0">
                  <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-[#0E6BA8] hover:bg-[#0d5c91] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Donation
                  </button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ID
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Donor
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Need
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {donations.map((donation) => (
                      <tr key={donation.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {donation.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div>
                            <div className="font-medium text-gray-900">{donation.name}</div>
                            <div className="text-gray-500">{donation.email}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                          ${donation.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(donation.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {donation.needId ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0E6BA8] bg-opacity-10 text-[#0E6BA8]">
                              {needs.find(n => n.id === donation.needId)?.title || "Unknown"}
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              General
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-[#0E6BA8] hover:text-[#0d5c91] mr-3">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {/* Needs Tab */}
          {activeTab === "needs" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between">
                <h2 className="text-xl font-bold text-gray-900">Need Management</h2>
                <div className="mt-3 md:mt-0">
                  <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-[#0E6BA8] hover:bg-[#0d5c91] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Need
                  </button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Title
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Category
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Progress
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Deadline
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Urgency
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {needs.map((need) => {
                      const progress = Math.min(100, Math.round((need.currentAmount / need.targetAmount) * 100));
                      return (
                        <tr key={need.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {need.title}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0E6BA8] bg-opacity-10 text-[#0E6BA8]">
                              {need.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                                <div 
                                  className="bg-[#0E6BA8] h-2 rounded-full" 
                                  style={{ width: `${progress}%` }}
                                ></div>
                              </div>
                              <span className="text-xs font-medium text-gray-600">
                                {progress}%
                              </span>
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              ${need.currentAmount.toLocaleString()} / ${need.targetAmount.toLocaleString()}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(need.deadline).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              need.urgency === "high" 
                                ? "bg-red-100 text-red-800" 
                                : need.urgency === "medium" 
                                  ? "bg-yellow-100 text-yellow-800" 
                                  : "bg-green-100 text-green-800"
                            }`}>
                              {need.urgency.charAt(0).toUpperCase() + need.urgency.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button className="text-[#0E6BA8] hover:text-[#0d5c91] mr-3">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {/* Events Tab */}
          {activeTab === "events" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between">
                <h2 className="text-xl font-bold text-gray-900">Event Management</h2>
                <div className="mt-3 md:mt-0">
                  <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-[#0E6BA8] hover:bg-[#0d5c91] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Event
                  </button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Event
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Volunteers
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {events.map((event) => (
                      <tr key={event.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{event.title}</div>
                          <div className="text-sm text-gray-500 line-clamp-1">{event.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(event.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0E6BA8] bg-opacity-10 text-[#0E6BA8]">
                            {event.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="flex items-center">
                            <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className="bg-[#0E6BA8] h-2 rounded-full" 
                                style={{ width: `${Math.min(100, (event.volunteersRegistered / event.volunteersNeeded) * 100)}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-medium text-gray-600">
                              {event.volunteersRegistered}/{event.volunteersNeeded}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-[#0E6BA8] hover:text-[#0d5c91] mr-3">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {/* Volunteers Tab */}
          {activeTab === "volunteers" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Volunteer Management</h2>
              </div>
              
              <div className="p-6">
                <div className="text-center py-12">
                  <Users className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-lg font-medium text-gray-900">Volunteer management coming soon</h3>
                  <p className="mt-1 text-gray-500">
                    This feature is under development. Please check back later.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
}