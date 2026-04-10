import React from "react";

const items = [
  "🌍 100% Internship & Placement Guarantee",
  "🎓 Limited Scholarships for Early Applicants",
  "🏫 Ranked #1 Culinary Management College",
  "💳 Education Loan & Student Credit Card Facility",
];

const TopBar = () => {
  return (
    <div className="w-full bg-blue-700 border-b border-blue-800 overflow-hidden">
      
      {/* Scrolling Wrapper */}
      <div className="whitespace-nowrap animate-scroll flex gap-8 px-4 py-2 text-white text-sm md:text-base font-medium">
        
        {items.map((item, index) => (
          <span key={index} className="flex items-center gap-2">
            {item}
          </span>
        ))}

        {/* Duplicate for smooth loop */}
        {items.map((item, index) => (
          <span key={"dup-" + index} className="flex items-center gap-2">
            {item}
          </span>
        ))}

      </div>
    </div>
  );
};

export default TopBar;