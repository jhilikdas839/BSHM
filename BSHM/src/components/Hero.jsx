import React from "react";

const images = [
  "https://i.pinimg.com/736x/bc/73/fe/bc73fe21fc3897dd02a432521346afce.jpg",
  "https://i.pinimg.com/736x/fb/4b/01/fb4b01a456654f133847c02fba314576.jpg",
  "https://i.pinimg.com/736x/b5/b6/98/b5b698a1459a8a7f27639902c7218d9b.jpg",
  "https://i.pinimg.com/1200x/98/39/89/983989027ff543f44847dc2c42fbd788.jpg",
  "https://i.pinimg.com/1200x/f1/0c/13/f10c13b950e82a2c7c0aa6cdaf4cf9ae.jpg",
  "https://i.pinimg.com/736x/62/b7/09/62b709e9f4a184dc70432d5597799033.jpg",
];

const Hero = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">

      {/* 🔥 Background Image */}
      <img
        src="https://images.unsplash.com/photo-1607237138185-eedd9c632b0b"
        alt="college"
        className="absolute w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen py-3 px-4 text-center">

        {/* 🔥 Image Grid */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8 max-w-5xl">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="grid"
              className="rounded-2xl h-28 sm:h-32 md:h-40 lg:h-48 w-full object-cover shadow-lg hover:scale-105 transition duration-300"
            />
          ))}
        </div>

        {/* 🔥 Heading */}
        <h1 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold mb-3 leading-tight">
          BSHM Admissions Open 2026–27
        </h1>

        {/* Subtext */}
        <p className="text-gray-300 text-sm sm:text-base md:text-lg mb-6 max-w-xl">
          Limited Scholarship Seats Available – Apply Now Before Seats Fill!
        </p>

        {/* 🔥 WhatsApp Button */}
        <a
          href="https://wa.me/917908880693?text=Hi%2C%20I%20want%20to%20know%20about%20BSHM%20admission"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-500 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base shadow-lg transition animate-zoom inline-block"
        >
          Admission & Scholarship Enquiry
        </a>

      </div>
    </div>
  );
};

export default Hero;