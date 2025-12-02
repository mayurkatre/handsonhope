"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Heart, Users, Target, Award, Shield, TrendingUp } from "lucide-react";

export default function AboutPage() {
  const teamMembers = [
    { name: "Siddhi Dinde", role: "Executive Director", initials: "SD" },
    { name: "Soundarya Arage", role: "Program Coordinator", initials: "SA" },
    { name: "Nikhil Sawant", role: "Child Welfare Specialist", initials: "NS" },
    { name: "Prajwal Mali", role: "Finance Director", initials: "PM" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassion First",
      description:
        "Every decision we make is guided by love and empathy for the children in our care.",
    },
    {
      icon: Shield,
      title: "Child Safety",
      description:
        "We maintain the highest standards of child protection and safeguarding practices.",
    },
    {
      icon: Target,
      title: "Measurable Impact",
      description:
        "We track and report outcomes to ensure every resource creates meaningful change.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We strive for excellence in care, education, and support services for all children.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0E6BA8] to-[#0d5c91] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">
              Our Mission
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              To provide every child with a loving, supportive environment where
              they can grow, learn, and reach their full potential through
              compassionate care and intelligent resource allocation.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Founded in 2015, Hands on Hope began with a simple mission: to
                  provide orphaned and vulnerable children with the care,
                  education, and opportunities they deserve. What started as a
                  small shelter for 12 children has grown into a comprehensive
                  support system serving 47 children across multiple facilities.
                </p>
                <p>
                  Our approach combines traditional compassionate care with
                  modern technology and data-driven decision making. Through our
                  intelligent recommendation system, we ensure that resources
                  reach where they're needed most, maximizing the impact of
                  every donation and volunteer hour.
                </p>
                <p>
                  Today, we're proud to have helped hundreds of children
                  transition to successful, independent lives through education,
                  vocational training, and continued mentorship.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#0E6BA8] mb-2">
                    47
                  </div>
                  <div className="text-gray-600 text-sm">Children in Care</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#FFB74D] mb-2">
                    9+
                  </div>
                  <div className="text-gray-600 text-sm">Years Operating</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#0E6BA8] mb-2">
                    200+
                  </div>
                  <div className="text-gray-600 text-sm">Children Helped</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#FFB74D] mb-2">
                    98%
                  </div>
                  <div className="text-gray-600 text-sm">Success Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-[#0E6BA8] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-[#0E6BA8]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Our Team
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-[#0E6BA8] to-[#0d5c91] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl font-bold text-white">
                    {member.initials}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="py-20 bg-gradient-to-r from-[#0E6BA8] to-[#0d5c91] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <TrendingUp className="w-16 h-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Our Commitment to Transparency
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            We believe in complete transparency. Every donation is tracked,
            every expense is reported, and every outcome is measured. You can
            see exactly how your support creates change in children's lives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/admin"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-[#0E6BA8] bg-white hover:bg-gray-50 rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50 transform hover:scale-105"
            >
              View Dashboard
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white hover:bg-white hover:text-[#0E6BA8] rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
