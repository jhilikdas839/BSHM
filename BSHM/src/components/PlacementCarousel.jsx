import React from "react";

const data = [
  {
    title: "100% Placement Support",
    desc: "Dedicated placement cell helping students secure top industry jobs.",
    icon: "🎯",
  },
  {
    title: "Top Recruiters",
    desc: "Placed in ITC, Taj, Marriott, Airlines & Cruise Lines.",
    icon: "🏨",
  },
  {
    title: "Industry Training",
    desc: "Hands-on training with real kitchen & hotel exposure.",
    icon: "👨‍🍳",
  },
  {
    title: "Global Opportunities",
    desc: "Work opportunities across India & abroad.",
    icon: "🌍",
  },
];

const PlacementCarousel = () => {
  return (
    <div className="w-full bg-gray-100 py-16 px-4">

      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-blue-900 text-center mb-4">
        Placement Highlights
      </h2>

      <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
        Our strong industry connections and practical training ensure successful career opportunities for every student.
      </p>

      {/* 🔥 Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">

        {data.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition duration-300 hover:-translate-y-2"
          >
            {/* Icon */}
            <div className="text-4xl mb-4">{item.icon}</div>

            {/* Title */}
            <h3 className="font-semibold text-lg text-gray-800 mb-2">
              {item.title}
            </h3>

            {/* Desc */}
            <p className="text-sm text-gray-500">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* 🔥 Stats Section */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto text-center">

        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-red-500">500+</h3>
          <p className="text-gray-600 text-sm">Students Placed</p>
        </div>

        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-red-500">50+</h3>
          <p className="text-gray-600 text-sm">Recruiting Companies</p>
        </div>

        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-red-500">10+</h3>
          <p className="text-gray-600 text-sm">Countries</p>
        </div>

        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-red-500">95%</h3>
          <p className="text-gray-600 text-sm">Placement Rate</p>
        </div>

      </div>

      {/* 🔥 CTA */}
      <div className="mt-10 text-center">
        <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full font-semibold transition hover:scale-105">
          Explore Placement Opportunities
        </button>
      </div>

    </div>
  );
};

export default PlacementCarousel;