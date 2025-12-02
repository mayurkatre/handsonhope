import { Heart } from "lucide-react";

export default function OrphanProfileCard({ orphan, onClick }) {
  return (
    <div
      className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden cursor-pointer group"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick();
        }
      }}
      aria-label={`View profile for ${orphan.firstName}, ${orphan.ageBracket} years old`}
    >
      {/* Header with ID badge */}
      <div className="bg-gradient-to-r from-[#0E6BA8] to-[#0d5c91] p-6 text-white">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-sm font-medium text-blue-100 mb-1">
              ID: {orphan.id}
            </div>
            <h3 className="text-2xl font-bold">{orphan.firstName}</h3>
          </div>
          <Heart className="w-6 h-6 text-blue-100 group-hover:fill-current transition-all duration-200" />
        </div>
        <div className="text-sm text-blue-100">Age: {orphan.ageBracket}</div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Interests */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            Interests
          </h4>
          <div className="flex flex-wrap gap-2">
            {orphan.interests.map((interest, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Needs Tags */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            Current Needs
          </h4>
          <div className="flex flex-wrap gap-2">
            {orphan.needsTags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-[#FFB74D] bg-opacity-20 text-[#FFB74D] text-xs font-semibold rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
        <button
          className="text-sm font-semibold text-[#0E6BA8] hover:text-[#0d5c91] focus:outline-none focus:underline"
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
        >
          View Full Profile →
        </button>
      </div>
    </div>
  );
}
