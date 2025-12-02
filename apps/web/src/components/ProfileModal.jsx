import { X } from "lucide-react";
import { useEffect } from "react";

export default function ProfileModal({ orphan, onClose }) {
  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";

    // Handle Escape key
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0E6BA8] to-[#0d5c91] p-6 text-white rounded-t-lg">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-sm font-medium text-blue-100 mb-1">
                Profile ID: {orphan.id}
              </div>
              <h2 id="modal-title" className="text-3xl font-bold">
                {orphan.firstName}
              </h2>
              <div className="text-blue-100 mt-2">
                Age: {orphan.ageBracket} •{" "}
                {orphan.gender === "male" ? "Male" : "Female"}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {/* Story */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              About {orphan.firstName}
            </h3>
            <p className="text-gray-700 leading-relaxed">{orphan.story}</p>
          </div>

          {/* Interests */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              Interests & Hobbies
            </h3>
            <div className="flex flex-wrap gap-2">
              {orphan.interests.map((interest, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Current Needs */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              Current Needs
            </h3>
            <ul className="space-y-2">
              {orphan.currentNeeds.map((need, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-2 h-2 bg-[#FFB74D] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">{need}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Needs Tags */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              Support Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {orphan.needsTags.map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-[#FFB74D] bg-opacity-20 text-[#FFB74D] text-sm font-semibold rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-lg flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 focus:outline-none focus:underline"
          >
            Close
          </button>
          <a
            href="/donate"
            className="px-6 py-2 text-sm font-semibold text-white bg-[#FFB74D] hover:bg-[#FFA726] rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFB74D] focus:ring-offset-2"
          >
            Support {orphan.firstName}
          </a>
        </div>
      </div>
    </div>
  );
}
