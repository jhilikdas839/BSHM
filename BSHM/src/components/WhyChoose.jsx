import React from "react";

const points = [
  "Industry-Focused Practical Training with advanced labs",
  "International training inbuilt with the course",
  "Live Kitchen & Bakery Sessions",
  "Indian, Continental & International Cuisine",
  "100% Placement Assistance",
  "Scholarships for Eligible Students",
  "Training in Professional Commercial Kitchens",
  "Experienced Chef Trainers from Industry",
  "Food Production, Bakery & Patisserie Specialization",
  "International Standard Kitchen Equipment",
  "Personality Development & Communication Training",
  "Industrial Visits to Hotels & Restaurants",
  "Career Opportunities in Hotels, Cruise Lines & Restaurants",
  "Guidance for International Culinary Careers",
];

const WhyChoose = () => {
  return (
    <div className="w-full bg-gray-100 py-16 px-4">

      {/* Title */}
      <h2 className="text-center text-2xl md:text-3xl font-bold text-blue-900 mb-10">
        Why Choose Indian BHSM
      </h2>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {points.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition duration-300"
          >
            {/* ✅ Icon */}
            <div className="text-green-500 text-lg mt-1">
              ✔
            </div>

            {/* Text */}
            <p className="text-gray-700 text-sm md:text-base">
              {item}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
};

export default WhyChoose;