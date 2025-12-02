"use client";

import { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { initializeData, getData, addVolunteer } from "../../utils/localStorage";
import { Users, Calendar, Heart, CheckCircle } from "lucide-react";

export default function VolunteerPage() {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    availability: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [volunteerSuccess, setVolunteerSuccess] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      await initializeData();
      const eventsData = getData("EVENTS") || [];
      setEvents(eventsData);
    };
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simple validation
    if (!formData.name || !formData.email) {
      alert("Please fill in all required fields");
      setIsSubmitting(false);
      return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      setIsSubmitting(false);
      return;
    }
    
    // Create volunteer record
    const volunteer = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      skills: formData.skills,
      availability: formData.availability
    };
    
    addVolunteer(volunteer);
    setVolunteerSuccess(true);
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      skills: "",
      availability: ""
    });
    setVolunteerSuccess(false);
  };

  // Filter upcoming events
  const upcomingEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    const today = new Date();
    return eventDate >= today;
  }).sort((a, b) => new Date(a.date) - new Date(b.date));

  if (volunteerSuccess) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        
        {/* Success Section */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Thank You for Volunteering!
            </h1>
            
            <p className="text-lg text-gray-600 mb-8">
              We're excited to have you join our team! We'll reach out soon with more details about volunteer opportunities.
            </p>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-medium">{formData.name}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{formData.email}</p>
                </div>
                
                {formData.phone && (
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium">{formData.phone}</p>
                  </div>
                )}
                
                {formData.skills && (
                  <div>
                    <p className="text-sm text-gray-500">Skills</p>
                    <p className="font-medium">{formData.skills}</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={resetForm}
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-[#0E6BA8] hover:bg-[#0d5c91] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
              >
                Sign Up Another Volunteer
              </button>
              
              <a
                href="/"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-[#0E6BA8] bg-white border border-[#0E6BA8] hover:bg-[#0E6BA8] hover:text-white rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
              >
                Return Home
              </a>
            </div>
          </div>
        </section>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0E6BA8] to-[#0d5c91] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Volunteer With Us
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Make a lasting impact in the lives of children through your time, talents, and compassion.
            </p>
          </div>
        </div>
      </section>

      {/* Volunteer Signup Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Signup Form */}
            <div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">Volunteer Signup</h2>
                </div>
                
                <div className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                        <Users className="w-5 h-5 mr-2 text-[#0E6BA8]" />
                        Personal Information
                      </h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                            placeholder="John Doe"
                          />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                              Email Address <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                              placeholder="john@example.com"
                            />
                          </div>
                          
                          <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                              placeholder="(555) 123-4567"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Skills & Availability</h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-1">
                            Skills & Expertise
                          </label>
                          <textarea
                            id="skills"
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            rows={3}
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                            placeholder="Teaching, cooking, carpentry, counseling, etc."
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-1">
                            Availability
                          </label>
                          <textarea
                            id="availability"
                            name="availability"
                            value={formData.availability}
                            onChange={handleChange}
                            rows={3}
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                            placeholder="Weekends, evenings, specific dates, etc."
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#FFB74D] hover:bg-[#FFA726] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FFB74D] ${
                          isSubmitting ? "opacity-75 cursor-not-allowed" : ""
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Submitting...
                          </>
                        ) : (
                          "Sign Up to Volunteer"
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            
            {/* Opportunities & Events */}
            <div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-8">
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">Upcoming Volunteer Opportunities</h2>
                </div>
                
                <div className="p-6">
                  {upcomingEvents.length > 0 ? (
                    <div className="space-y-6">
                      {upcomingEvents.map((event) => (
                        <div key={event.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow duration-200">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0E6BA8] bg-opacity-10 text-[#0E6BA8]">
                              {event.type}
                            </span>
                          </div>
                          
                          <p className="text-gray-600 text-sm mb-4">
                            {event.description}
                          </p>
                          
                          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1.5" />
                              <span>
                                {new Date(event.date).toLocaleDateString('en-US', {
                                  weekday: 'short',
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric'
                                })}
                              </span>
                            </div>
                            
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-1.5" />
                              <span>
                                {event.volunteersRegistered}/{event.volunteersNeeded} volunteers
                              </span>
                            </div>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t border-gray-100">
                            <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-[#0E6BA8] hover:bg-[#0d5c91] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2">
                              RSVP for Event
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Calendar className="mx-auto h-12 w-12 text-gray-400" />
                      <h3 className="mt-2 text-lg font-medium text-gray-900">No upcoming events</h3>
                      <p className="mt-1 text-gray-500">
                        Check back soon for new volunteer opportunities.
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Testimonials */}
              <div className="bg-gradient-to-br from-[#0E6BA8] to-[#0d5c91] rounded-lg shadow-sm p-6 text-white">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <Heart className="w-5 h-5 mr-2" />
                  Volunteer Stories
                </h2>
                
                <blockquote className="italic mb-4">
                  "Volunteering at Hands on Hope has been one of the most rewarding experiences of my life. Seeing the smiles on the children's faces makes everything worth it."
                </blockquote>
                
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                    <span className="font-bold">SJ</span>
                  </div>
                  <div>
                    <div className="font-medium">Sarah Johnson</div>
                    <div className="text-sm text-blue-100">Volunteer since 2020</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}