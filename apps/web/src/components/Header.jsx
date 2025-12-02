import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/profiles", label: "Orphan Profiles" },
    { href: "/needs", label: "Needs Board" },
    { href: "/events", label: "Events" },
    { href: "/volunteer", label: "Volunteer" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center space-x-2 group focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2 rounded"
          >
            <div className="w-10 h-10 bg-[#0E6BA8] rounded-lg flex items-center justify-center group-hover:bg-[#0d5c91] transition-colors duration-200">
              <Heart className="w-6 h-6 text-white fill-white" />
            </div>
            <span className="font-bold text-xl text-gray-900 group-hover:text-[#0E6BA8] transition-colors duration-200">
              Hands on Hope
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#0E6BA8] hover:bg-gray-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href="/donate"
              className="px-4 py-2 text-sm font-semibold text-white bg-[#FFB74D] hover:bg-[#FFA726] rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFB74D] focus:ring-offset-2 transform hover:scale-105"
            >
              Donate Now
            </a>
            <a
              href="/admin"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-[#0E6BA8] border border-gray-300 hover:border-[#0E6BA8] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
            >
              Admin
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-[#0E6BA8] hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-base font-medium text-gray-700 hover:text-[#0E6BA8] hover:bg-gray-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 space-y-2">
                <a
                  href="/donate"
                  className="block w-full px-4 py-2 text-center text-sm font-semibold text-white bg-[#FFB74D] hover:bg-[#FFA726] rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFB74D] focus:ring-offset-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Donate Now
                </a>
                <a
                  href="/admin"
                  className="block w-full px-4 py-2 text-center text-sm font-medium text-gray-700 hover:text-[#0E6BA8] border border-gray-300 hover:border-[#0E6BA8] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6BA8] focus:ring-offset-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
