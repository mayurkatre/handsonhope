import {
  Heart,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-[#0E6BA8] rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white fill-white" />
              </div>
              <span className="font-bold text-xl text-white">
                Hands on Hope
              </span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Providing intelligent orphanage support to create brighter futures
              for children in need.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-[#0E6BA8] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2 focus:ring-offset-gray-900"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-[#0E6BA8] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2 focus:ring-offset-gray-900"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-[#0E6BA8] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2 focus:ring-offset-gray-900"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-[#0E6BA8] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2 focus:ring-offset-gray-900"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/about"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/profiles"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  Orphan Profiles
                </a>
              </li>
              <li>
                <a
                  href="/needs"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  Current Needs
                </a>
              </li>
              <li>
                <a
                  href="/events"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  Events
                </a>
              </li>
              <li>
                <a
                  href="/admin"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  Admin Dashboard
                </a>
              </li>
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="font-semibold text-white mb-4">Get Involved</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/donate"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  Make a Donation
                </a>
              </li>
              <li>
                <a
                  href="/volunteer"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  Become a Volunteer
                </a>
              </li>
              <li>
                <a
                  href="/events"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  Attend Events
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#FFB74D]" />
                <span className="text-sm">
                  123 Hope Street, Compassion City, HC 12345
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-[#FFB74D]" />
                <a
                  href="tel:+15551234567"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 flex-shrink-0 text-[#FFB74D]" />
                <a
                  href="mailto:info@handsonhope.org"
                  className="text-sm hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
                >
                  info@handsonhope.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} Hands on Hope. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a
                href="#"
                className="text-sm text-gray-400 hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-gray-400 hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-sm text-gray-400 hover:text-white transition-colors duration-200 focus:outline-none focus:underline"
              >
                Transparency Report
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
