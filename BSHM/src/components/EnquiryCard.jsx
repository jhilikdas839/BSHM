import React, { useState, useEffect } from "react";

const images = [
  "https://i.pinimg.com/736x/62/b7/09/62b709e9f4a184dc70432d5597799033.jpg",
  "https://i.pinimg.com/736x/bc/73/fe/bc73fe21fc3897dd02a432521346afce.jpg",
  "https://i.pinimg.com/736x/fb/4b/01/fb4b01a456654f133847c02fba314576.jpg",
];

const EnquiryCard = () => {
  const [current, setCurrent] = useState(0);

  // 🔄 Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex flex-col items-center py-10 px-4 bg-gray-100">

      {/* 🔴 TOP CTA BAR */}
      <div className="bg-red-500 text-white px-6 py-3 rounded-xl shadow-md text-center mb-8 max-w-3xl w-full">
        <p className="font-semibold text-sm md:text-base">
          🔐 Unlock Scholarship & Fee Details
        </p>
        <p className="text-xs md:text-sm opacity-90">
          ⚡ Limited Seats Available | Get Instant Admission Support
        </p>
      </div>

      {/* 📸 CARD */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-md w-full">

        {/* 🔥 IMAGE CAROUSEL */}
        <div className="relative w-full h-64 overflow-hidden">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              className={`absolute w-full h-full object-cover transition-all duration-700 ${
                index === current ? "opacity-100 scale-100" : "opacity-0 scale-110"
              }`}
            />
          ))}

          {/* 🔘 DOTS */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <div
                key={index}
                className={`w-2.5 h-2.5 rounded-full ${
                  index === current ? "bg-red-500" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 text-center">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Start Your Hospitality Journey
          </h3>

          <p className="text-gray-500 text-sm mb-4">
            Get complete admission guidance, scholarship details & career support.
          </p>

          {/* 🔥 ZOOM BUTTON */}
          <a
  href="https://wa.me/917908880693?text=Hi%2C%20I%20want%20to%20know%20about%20BSHM%20admission"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full font-medium shadow-md transition animate-zoom inline-block"
>
  Admission & Course Fee Enquiry
</a>
        </div>
      </div>

    </div>
  );
};

export default EnquiryCard;