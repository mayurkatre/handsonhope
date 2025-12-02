"use client";

import { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { initializeData, getData, addDonation } from "../../utils/localStorage";
import { Heart, DollarSign, User, MessageCircle, RotateCcw } from "lucide-react";

export default function DonatePage() {
  const [needs, setNeeds] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
    needId: "",
    message: "",
    recurring: false
  });
  const [quickAmounts] = useState([25, 50, 100, 250, 500]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [donationSuccess, setDonationSuccess] = useState(false);
  const [donationId, setDonationId] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      await initializeData();
      const needsData = getData("NEEDS") || [];
      setNeeds(needsData);
      
      // Check if there's a need pre-selected via URL param
      const urlParams = new URLSearchParams(window.location.search);
      const needId = urlParams.get('need');
      if (needId) {
        setFormData(prev => ({ ...prev, needId }));
      }
    };
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAmountSelect = (amount) => {
    setFormData(prev => ({ ...prev, amount: amount.toString() }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simple validation
    if (!formData.name || !formData.email || !formData.amount) {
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
    
    // Validate amount
    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid donation amount");
      setIsSubmitting(false);
      return;
    }
    
    // Create donation record
    const donation = {
      name: formData.name,
      email: formData.email,
      amount: amount,
      needId: formData.needId || null,
      message: formData.message,
      recurring: formData.recurring,
      category: formData.needId 
        ? needs.find(n => n.id === formData.needId)?.category || "General"
        : "General"
    };
    
    const newDonation = addDonation(donation);
    setDonationId(newDonation.id);
    setDonationSuccess(true);
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      amount: "",
      needId: "",
      message: "",
      recurring: false
    });
    setDonationSuccess(false);
    setDonationId(null);
  };

  // Find the selected need for display
  const selectedNeed = formData.needId 
    ? needs.find(need => need.id === formData.needId) 
    : null;

  if (donationSuccess) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        
        {/* Success Section */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-green-600 fill-current" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Thank You for Your Donation!
            </h1>
            
            <p className="text-lg text-gray-600 mb-8">
              Your generous contribution of <span className="font-semibold text-[#0E6BA8]">${parseFloat(formData.amount).toLocaleString()}</span> will make a real difference in a child's life.
            </p>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Donation Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Donation ID</p>
                  <p className="font-medium">{donationId}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="font-medium">{new Date().toLocaleDateString()}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Amount</p>
                  <p className="font-medium text-[#0E6BA8]">${parseFloat(formData.amount).toLocaleString()}</p>
                </div>
                
                {selectedNeed && (
                  <div>
                    <p className="text-sm text-gray-500">Designated Need</p>
                    <p className="font-medium">{selectedNeed.title}</p>
                  </div>
                )}
              </div>
              
              {formData.message && (
                <div className="mt-4">
                  <p className="text-sm text-gray-500">Your Message</p>
                  <p className="font-medium">{formData.message}</p>
                </div>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={resetForm}
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-[#0E6BA8] hover:bg-[#0d5c91] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Make Another Donation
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
              Make a Donation
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Your generosity transforms lives. Every dollar you contribute goes directly to supporting children in our care.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Form Section */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Donation Details</h2>
            </div>
            
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Donor Information */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <User className="w-5 h-5 mr-2 text-[#0E6BA8]" />
                    Your Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  </div>
                </div>
                
                {/* Donation Amount */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <DollarSign className="w-5 h-5 mr-2 text-[#0E6BA8]" />
                    Donation Amount <span className="text-red-500">*</span>
                  </h3>
                  
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-4">
                    {quickAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => handleAmountSelect(amount)}
                        className={`py-3 px-2 text-sm font-medium rounded-lg border transition-colors duration-200 ${
                          formData.amount === amount.toString()
                            ? "border-[#0E6BA8] bg-[#0E6BA8] text-white"
                            : "border-gray-300 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>
                  
                  <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                      Custom Amount
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 sm:text-sm">$</span>
                      </div>
                      <input
                        type="number"
                        id="amount"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        min="1"
                        step="0.01"
                        className="block w-full pl-7 rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                </div>
                
                {/* Need Selection */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Designate Your Donation</h3>
                  
                  <div>
                    <label htmlFor="needId" className="block text-sm font-medium text-gray-700 mb-1">
                      Select a Specific Need (Optional)
                    </label>
                    <select
                      id="needId"
                      name="needId"
                      value={formData.needId}
                      onChange={handleChange}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                    >
                      <option value="">General Donation</option>
                      {needs.map((need) => (
                        <option key={need.id} value={need.id}>
                          {need.title} (${need.currentAmount.toLocaleString()} / ${need.targetAmount.toLocaleString()} raised)
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  {selectedNeed && (
                    <div className="mt-3 p-4 bg-blue-50 rounded-lg border border-blue-100">
                      <h4 className="font-medium text-gray-900">{selectedNeed.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{selectedNeed.description}</p>
                      <div className="mt-2 flex items-center text-sm">
                        <span className="text-gray-600">
                          Progress: ${(selectedNeed.currentAmount).toLocaleString()} / ${(selectedNeed.targetAmount).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Message */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <MessageCircle className="w-5 h-5 mr-2 text-[#0E6BA8]" />
                    Your Message (Optional)
                  </h3>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Leave a message or dedication
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0E6BA8] focus:ring-[#0E6BA8]"
                      placeholder="Share a message of encouragement or dedicate this donation..."
                    />
                  </div>
                </div>
                
                {/* Recurring Donation */}
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="recurring"
                      name="recurring"
                      type="checkbox"
                      checked={formData.recurring}
                      onChange={handleChange}
                      className="focus:ring-[#0E6BA8] h-4 w-4 text-[#0E6BA8] border-gray-300 rounded"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="recurring" className="font-medium text-gray-700">
                      Make this a monthly recurring donation
                    </label>
                    <p className="text-gray-500">
                      Support our ongoing mission with automatic monthly contributions.
                    </p>
                  </div>
                </div>
                
                {/* Submit Button */}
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
                        Processing...
                      </>
                    ) : (
                      "Complete Donation"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}