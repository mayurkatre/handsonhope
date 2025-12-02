"use client";

import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  Heart,
  TrendingUp,
  Users,
  Target,
  ChevronRight,
  Quote,
} from "lucide-react";
import { initializeData, getData } from "../utils/localStorage";

export default function HomePage() {
  const [stats, setStats] = useState(null);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      await initializeData();
      setStats(getData("STATS"));
      setTestimonials(getData("TESTIMONIALS") || []);
    };
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0E6BA8] to-[#0d5c91] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFB74D] rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                Hands on Hope — Intelligent orphanage support
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Every child deserves love, care, and opportunity. Join us in
                creating brighter futures through compassionate support and
                intelligent resource allocation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/donate"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-[#0E6BA8] bg-white hover:bg-gray-50 rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50 transform hover:scale-105"
                >
                  Donate Now
                  <Heart className="ml-2 w-5 h-5 fill-current" />
                </a>
                <a
                  href="/volunteer"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-[#FFB74D] hover:bg-[#FFA726] rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FFB74D] focus:ring-opacity-50 transform hover:scale-105"
                >
                  Volunteer
                  <ChevronRight className="ml-2 w-5 h-5" />
                </a>
              </div>
              <a
                href="/needs"
                className="inline-block mt-6 text-blue-100 hover:text-white underline focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0E6BA8] rounded"
              >
                View Current Needs →
              </a>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-white opacity-10 rounded-2xl transform rotate-3"></div>
                <div className="relative bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-30">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-5xl font-bold mb-2">
                        {stats?.kidsHelped || 47}
                      </div>
                      <div className="text-blue-100 text-sm">Kids Helped</div>
                    </div>
                    <div className="text-center">
                      <div className="text-5xl font-bold mb-2">
                        ${((stats?.fundsRaised || 28450) / 1000).toFixed(0)}k
                      </div>
                      <div className="text-blue-100 text-sm">Funds Raised</div>
                    </div>
                    <div className="text-center">
                      <div className="text-5xl font-bold mb-2">
                        {stats?.activeNeeds || 8}
                      </div>
                      <div className="text-blue-100 text-sm">Active Needs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-5xl font-bold mb-2">
                        {stats?.volunteers || 23}
                      </div>
                      <div className="text-blue-100 text-sm">Volunteers</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Mobile */}
      <section className="lg:hidden bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-4xl font-bold text-[#0E6BA8] mb-2">
                {stats?.kidsHelped || 47}
              </div>
              <div className="text-gray-600 text-sm">Kids Helped</div>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-4xl font-bold text-[#0E6BA8] mb-2">
                ${((stats?.fundsRaised || 28450) / 1000).toFixed(0)}k
              </div>
              <div className="text-gray-600 text-sm">Funds Raised</div>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-4xl font-bold text-[#0E6BA8] mb-2">
                {stats?.activeNeeds || 8}
              </div>
              <div className="text-gray-600 text-sm">Active Needs</div>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-4xl font-bold text-[#0E6BA8] mb-2">
                {stats?.volunteers || 23}
              </div>
              <div className="text-gray-600 text-sm">Volunteers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0E6BA8] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-[#0E6BA8]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Compassionate Care
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We provide loving, supportive environments where children can
                thrive physically, emotionally, and mentally.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFB74D] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-[#FFB74D]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Intelligent Support
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our smart recommendation system ensures resources go where
                they're needed most, maximizing impact for every child.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0E6BA8] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-[#0E6BA8]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Transparent Impact
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Every donation is tracked and reported. See exactly how your
                contribution makes a difference in children's lives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#FFB74D] to-[#FFA726] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg text-gray-800 mb-8 max-w-2xl mx-auto">
            Whether through donations, volunteering, or spreading awareness,
            your support changes lives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/profiles"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-[#0E6BA8] hover:bg-[#0d5c91] rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#0E6BA8] focus:ring-opacity-50 transform hover:scale-105"
            >
              Meet the Children
              <Users className="ml-2 w-5 h-5" />
            </a>
            <a
              href="/needs"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-gray-900 bg-white hover:bg-gray-50 rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50 transform hover:scale-105"
            >
              View Needs Board
              <ChevronRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              What People Are Saying
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <Quote className="w-10 h-10 text-[#0E6BA8] opacity-20 mb-4" />
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-[#0E6BA8] bg-opacity-10 rounded-full flex items-center justify-center mr-4">
                      <span className="text-[#0E6BA8] font-bold text-lg">
                        {testimonial.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-gray-600">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
