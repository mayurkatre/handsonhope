"use client";

import { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { initializeData, getData } from "../../utils/localStorage";
import { getRecommendedNeeds, getUrgencyBadge, formatDeadline } from "../../utils/recommendations";
import { Target, Filter, TrendingUp, Clock, DollarSign } from "lucide-react";

export default function NeedsBoardPage() {
  const [needs, setNeeds] = useState([]);
  const [recommendedNeeds, setRecommendedNeeds] = useState([]);
  const [filteredNeeds, setFilteredNeeds] = useState([]);
  const [filters, setFilters] = useState({
    category: "",
    urgency: "",
    sort: "mostUrgent"
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      await initializeData();
      const needsData = getData("NEEDS") || [];
      const donorPreferences = getData("DONOR_PREFERENCES") || {};
      
      setNeeds(needsData);
      setRecommendedNeeds(getRecommendedNeeds(needsData, donorPreferences, 5));
    };
    loadData();
  }, []);

  useEffect(() => {
    let result = [...needs];
    
    // Apply category filter
    if (filters.category) {
      result = result.filter(need => need.category === filters.category);
    }
    
    // Apply urgency filter
    if (filters.urgency) {
      result = result.filter(need => need.urgency === filters.urgency);
    }
    
    // Apply sorting
    switch (filters.sort) {
      case "mostUrgent":
        result.sort((a, b) => {
          // Sort by urgency first, then by deadline
          const urgencyOrder = { high: 3, medium: 2, low: 1 };
          if (urgencyOrder[b.urgency] !== urgencyOrder[a.urgency]) {
            return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
          }
          return new Date(a.deadline) - new Date(b.deadline);
        });
        break;
      case "newest":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "leastFunded":
        result.sort((a, b) => {
          const aPercent = a.currentAmount / a.targetAmount;
          const bPercent = b.currentAmount / b.targetAmount;
          return aPercent - bPercent;
        });
        break;
      default:
        break;
    }
    
    setFilteredNeeds(result);
  }, [filters, needs]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: "",
      urgency: "",
      sort: "mostUrgent"
    });
  };

  const categoryOptions = ["Education", "Healthcare", "Clothing", "Nutrition", "Shelter"];
  const urgencyOptions = [
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" }
  ];
  const sortOptions = [
    { value: "mostUrgent", label: "Most Urgent" },
    { value: "newest", label: "Newest" },
    { value: "leastFunded", label: "Least Funded" }
  ];

  // Calculate progress percentage
  const calculateProgress = (current, target) => {
    return Math.min(100, Math.round((current / target) * 100));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0E6BA8] to-[#0d5c91] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Needs Board
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              See where your support is needed most. Every contribution helps us meet critical needs and transform lives.
            </p>
          </div>
        </div>
      </section>

      {/* Recommended Needs Section */}
      {recommendedNeeds.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                Recommended for You
              </h2>
              <div className="flex items-center text-sm text-gray-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>Based on your donation history</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedNeeds.map((need) => {
                const progress = calculateProgress(need.currentAmount, need.targetAmount);
                const urgencyBadge = getUrgencyBadge(need);
                
                return (
                  <div key={need.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-gray-900">{need.title}</h3>
                        {urgencyBadge && (
                          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${urgencyBadge.color} ${urgencyBadge.textColor}`}>
                            {urgencyBadge.label}
                          </span>
                        )}
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {need.description}
                      </p>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">${need.currentAmount.toLocaleString()} raised</span>
                          <span className="font-medium text-gray-900">${need.targetAmount.toLocaleString()} goal</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[#0E6BA8] h-2 rounded-full" 
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center">
                          <Target className="w-4 h-4 mr-1" />
                          <span>{need.category}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>{formatDeadline(need.deadline)}</span>
                        </div>
                      </div>
                      
                      <a
                        href={`/donate?need=${need.id}`}
                        className="w-full inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#FFB74D] hover:bg-[#FFA726] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFB74D] focus:ring-offset-2"
                      >
                        Fund This Need
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Filters Section */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center">
              <Target className="w-5 h-5 text-[#0E6BA8] mr-2" />
              <span className="font-medium text-gray-900">
                {filteredNeeds.length} {filteredNeeds.length === 1 ? 'Need' : 'Needs'} Found
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters & Sort
              </button>
              
              {(filters.category || filters.urgency || filters.sort !== "mostUrgent") && (
                <button
                  onClick={clearFilters}
                  className="text-sm font-medium text-[#0E6BA8] hover:text-[#0d5c91] focus:outline-none focus:underline"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>
          
          {showFilters && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  id="category-filter"
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                >
                  <option value="">All Categories</option>
                  {categoryOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="urgency-filter" className="block text-sm font-medium text-gray-700 mb-1">
                  Urgency
                </label>
                <select
                  id="urgency-filter"
                  value={filters.urgency}
                  onChange={(e) => handleFilterChange('urgency', e.target.value)}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                >
                  <option value="">All Urgencies</option>
                  {urgencyOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="sort-filter" className="block text-sm font-medium text-gray-700 mb-1">
                  Sort By
                </label>
                <select
                  id="sort-filter"
                  value={filters.sort}
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Needs Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredNeeds.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNeeds.map((need) => {
                const progress = calculateProgress(need.currentAmount, need.targetAmount);
                const urgencyBadge = getUrgencyBadge(need);
                
                return (
                  <div key={need.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-gray-900">{need.title}</h3>
                        {urgencyBadge && (
                          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${urgencyBadge.color} ${urgencyBadge.textColor}`}>
                            {urgencyBadge.label}
                          </span>
                        )}
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {need.description}
                      </p>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">${need.currentAmount.toLocaleString()} raised</span>
                          <span className="font-medium text-gray-900">${need.targetAmount.toLocaleString()} goal</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[#0E6BA8] h-2 rounded-full" 
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center">
                          <Target className="w-4 h-4 mr-1" />
                          <span>{need.category}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>{formatDeadline(need.deadline)}</span>
                        </div>
                      </div>
                      
                      <a
                        href={`/donate?need=${need.id}`}
                        className="w-full inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#FFB74D] hover:bg-[#FFA726] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFB74D] focus:ring-offset-2"
                      >
                        Fund This Need
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Target className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900">No needs found</h3>
              <p className="mt-1 text-gray-500">
                Try adjusting your filters to see more results.
              </p>
              <div className="mt-6">
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#0E6BA8] hover:bg-[#0d5c91] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0E6BA8]"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}