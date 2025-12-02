"use client";

import { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { initializeData, getData, rsvpToEvent } from "../../utils/localStorage";
import { Calendar, Users, Share2, Filter } from "lucide-react";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [filters, setFilters] = useState({
    eventType: ""
  });
  const [showFilters, setShowFilters] = useState(false);
  const [rsvpSuccess, setRsvpSuccess] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      await initializeData();
      const eventsData = getData("EVENTS") || [];
      setEvents(eventsData);
      setFilteredEvents(eventsData);
    };
    loadData();
  }, []);

  useEffect(() => {
    let result = [...events];
    
    if (filters.eventType) {
      result = result.filter(event => event.type === filters.eventType);
    }
    
    setFilteredEvents(result);
  }, [filters, events]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      eventType: ""
    });
  };

  const eventTypeOptions = [
    { value: "volunteer", label: "Volunteer" },
    { value: "celebration", label: "Celebration" },
    { value: "education", label: "Education" },
    { value: "fundraiser", label: "Fundraiser" },
    { value: "donor", label: "Donor Event" }
  ];

  const handleRSVP = (eventId, eventName) => {
    const userName = prompt("Please enter your name for the RSVP:");
    if (userName) {
      const success = rsvpToEvent(eventId, userName);
      if (success) {
        setRsvpSuccess(eventId);
        setTimeout(() => setRsvpSuccess(null), 3000);
        
        // Update the events list to show new registration count
        setEvents(prev => prev.map(event => 
          event.id === eventId 
            ? { ...event, volunteersRegistered: event.volunteersRegistered + 1 }
            : event
        ));
      } else {
        alert("Failed to RSVP for the event. Please try again.");
      }
    }
  };

  const shareEvent = (event) => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href
      }).catch(console.error);
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert("Event link copied to clipboard!");
    }
  };

  // Group events by month
  const groupedEvents = filteredEvents.reduce((groups, event) => {
    const eventDate = new Date(event.date);
    const monthYear = eventDate.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
    
    if (!groups[monthYear]) {
      groups[monthYear] = [];
    }
    
    groups[monthYear].push(event);
    return groups;
  }, {});

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0E6BA8] to-[#0d5c91] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Events Calendar
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Join us for upcoming events, celebrations, and opportunities to make a difference in children's lives.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 text-[#0E6BA8] mr-2" />
              <span className="font-medium text-gray-900">
                {filteredEvents.length} {filteredEvents.length === 1 ? 'Event' : 'Events'} Found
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
              
              {filters.eventType && (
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
            <div className="mt-6">
              <div>
                <label htmlFor="eventType-filter" className="block text-sm font-medium text-gray-700 mb-1">
                  Event Type
                </label>
                <select
                  id="eventType-filter"
                  value={filters.eventType}
                  onChange={(e) => handleFilterChange('eventType', e.target.value)}
                  className="w-full md:w-64 rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                >
                  <option value="">All Event Types</option>
                  {eventTypeOptions.map(option => (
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

      {/* Events List */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {Object.keys(groupedEvents).length > 0 ? (
            <div className="space-y-12">
              {Object.entries(groupedEvents).map(([monthYear, monthEvents]) => (
                <div key={monthYear}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{monthYear}</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {monthEvents.map((event) => {
                      const eventDate = new Date(event.date);
                      const isPastEvent = eventDate < new Date();
                      const progress = Math.min(100, Math.round((event.volunteersRegistered / event.volunteersNeeded) * 100));
                      
                      return (
                        <div key={event.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                          <div className="p-6">
                            <div className="flex justify-between items-start mb-3">
                              <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0E6BA8] bg-opacity-10 text-[#0E6BA8]">
                                {event.type}
                              </span>
                            </div>
                            
                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                              {event.description}
                            </p>
                            
                            <div className="space-y-3 mb-4">
                              <div className="flex items-center text-sm text-gray-500">
                                <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                                <span>
                                  {eventDate.toLocaleDateString('en-US', {
                                    weekday: 'short',
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric'
                                  })}
                                </span>
                              </div>
                              
                              <div className="flex items-center text-sm text-gray-500">
                                <Users className="w-4 h-4 mr-2 flex-shrink-0" />
                                <span>
                                  {event.volunteersRegistered}/{event.volunteersNeeded} volunteers registered
                                </span>
                              </div>
                              
                              <div>
                                <div className="w-full bg-gray-200 rounded-full h-1.5">
                                  <div 
                                    className="bg-[#0E6BA8] h-1.5 rounded-full" 
                                    style={{ width: `${progress}%` }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex justify-between">
                              <button
                                onClick={() => handleRSVP(event.id, event.title)}
                                disabled={isPastEvent}
                                className={`inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                                  isPastEvent
                                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                    : rsvpSuccess === event.id
                                      ? "bg-green-100 text-green-800"
                                      : "bg-[#0E6BA8] bg-opacity-10 text-[#0E6BA8] hover:bg-[#0E6BA8] hover:text-white focus:ring-[#0E6BA8]"
                                }`}
                              >
                                {rsvpSuccess === event.id ? "RSVP Confirmed!" : isPastEvent ? "Event Passed" : "RSVP"}
                              </button>
                              
                              <button
                                onClick={() => shareEvent(event)}
                                className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-[#0E6BA8] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
                              >
                                <Share2 className="w-4 h-4 mr-1" />
                                Share
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900">No events found</h3>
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