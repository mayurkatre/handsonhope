"use client";

import { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import OrphanProfileCard from "../../components/OrphanProfileCard";
import ProfileModal from "../../components/ProfileModal";
import { initializeData, getData } from "../../utils/localStorage";
import { Users, Filter } from "lucide-react";

export default function OrphanProfilesPage() {
  const [orphans, setOrphans] = useState([]);
  const [filteredOrphans, setFilteredOrphans] = useState([]);
  const [selectedOrphan, setSelectedOrphan] = useState(null);
  const [filters, setFilters] = useState({
    age: "",
    gender: "",
    supportCategory: ""
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      await initializeData();
      const orphansData = getData("ORPHANS") || [];
      setOrphans(orphansData);
      setFilteredOrphans(orphansData);
    };
    loadData();
  }, []);

  useEffect(() => {
    let result = [...orphans];
    
    if (filters.age) {
      result = result.filter(orphan => orphan.ageBracket === filters.age);
    }
    
    if (filters.gender) {
      result = result.filter(orphan => orphan.gender === filters.gender);
    }
    
    if (filters.supportCategory) {
      result = result.filter(orphan => 
        orphan.needsTags.includes(filters.supportCategory)
      );
    }
    
    setFilteredOrphans(result);
  }, [filters, orphans]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      age: "",
      gender: "",
      supportCategory: ""
    });
  };

  const ageOptions = ["0-5", "6-10", "11-15", "16-18"];
  const genderOptions = ["male", "female"];
  const supportCategories = ["Education", "Healthcare", "Clothing", "Nutrition", "Shelter"];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0E6BA8] to-[#0d5c91] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Orphan Profiles
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Meet the incredible children in our care. Each profile tells a unique story of resilience, hope, and dreams for the future.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center">
              <Users className="w-5 h-5 text-[#0E6BA8] mr-2" />
              <span className="font-medium text-gray-900">
                {filteredOrphans.length} {filteredOrphans.length === 1 ? 'Child' : 'Children'} Found
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </button>
              
              {(filters.age || filters.gender || filters.supportCategory) && (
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
                <label htmlFor="age-filter" className="block text-sm font-medium text-gray-700 mb-1">
                  Age Bracket
                </label>
                <select
                  id="age-filter"
                  value={filters.age}
                  onChange={(e) => handleFilterChange('age', e.target.value)}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                >
                  <option value="">All Ages</option>
                  {ageOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="gender-filter" className="block text-sm font-medium text-gray-700 mb-1">
                  Gender
                </label>
                <select
                  id="gender-filter"
                  value={filters.gender}
                  onChange={(e) => handleFilterChange('gender', e.target.value)}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                >
                  <option value="">All Genders</option>
                  {genderOptions.map(option => (
                    <option key={option} value={option}>
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-1">
                  Support Category
                </label>
                <select
                  id="category-filter"
                  value={filters.supportCategory}
                  onChange={(e) => handleFilterChange('supportCategory', e.target.value)}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                >
                  <option value="">All Categories</option>
                  {supportCategories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Profiles Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredOrphans.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredOrphans.map((orphan) => (
                <OrphanProfileCard
                  key={orphan.id}
                  orphan={orphan}
                  onClick={() => setSelectedOrphan(orphan)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900">No profiles found</h3>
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

      {/* Profile Modal */}
      {selectedOrphan && (
        <ProfileModal
          orphan={selectedOrphan}
          onClose={() => setSelectedOrphan(null)}
        />
      )}

      <Footer />
    </div>
  );
}