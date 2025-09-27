import React from "react";

const Banner = ({ inProgressCount, resolvedCount }) => {
  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* In-Progress Card */}
          <div
            className="rounded-lg p-8 text-white transform hover:scale-105 transition duration-300 shadow-lg relative overflow-hidden"
            style={{
              backgroundImage:
                'linear-gradient(135deg, rgba(139, 92, 246, 0.9), rgba(79, 70, 229, 0.9)), url("/vector1.png")',
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center h-full min-h-[120px]">
              <h2 className="text-lg font-medium mb-4 opacity-90">
                In-Progress
              </h2>
              <div className="text-4xl font-bold">{inProgressCount}</div>
            </div>
          </div>

          {/* Resolved Card */}
          <div
            className="rounded-lg p-8 text-white transform hover:scale-105 transition duration-300 shadow-lg relative overflow-hidden"
            style={{
              backgroundImage:
                'linear-gradient(135deg, rgba(34, 197, 94, 0.9), rgba(22, 163, 74, 0.9)), url("/vector1.png")',
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center h-full min-h-[120px]">
              <h2 className="text-lg font-medium mb-4 opacity-90">Resolved</h2>
              <div className="text-4xl font-bold">{resolvedCount}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
