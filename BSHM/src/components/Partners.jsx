import React from "react";

const logos = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlTHgo1KYvjN-DtJzYA9WPPTrxJ_5E77-Jqw&s",

  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_xj1y_sZWN2fkJ-O1HolZThBeez7n2W2FNQ&s",

  "https://download.logo.wine/logo/Hilton_Portland_Hotel/Hilton_Portland_Hotel-Logo.wine.png",
  "https://logowik.com/content/uploads/images/hyatt-hotels-corporation9011.jpg",

  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXZGNDudXpZ5Tw8qMNjZ-0Nakd3gDLtCvw7g&s",


  "https://www.ihgplc.com/~/media/Images/I/Ihg-Plc/images/about-us/our-history/history-images/history-2.jpg?h=422&iar=0&w=750",


  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzzHwg8fQ9nrXrza7tCITV22TKYxKxIbw3OA&s",

  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAxWTpk40Zr5RBPmssbcdQJ63pcryy1eXFtA&s",


  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD20-YSExkHjNALW661VP7fhG6HhvhHCLAnw&s",


  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFkmy47WBaeJsqt5p8-gL0kmk5xcCEk5BqpA&s",


  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMvWccLiuc4Din9wDo1oVi5KhElmPmKPPElQ&s",

  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB9tsFMban7XwQBoH91nJPw10eA4JBAFJ_bA&s",
];

const Partners = () => {
  return (
    <div className="w-full py-10 bg-gray-100">

      {/* Title */}
      <h2 className="text-center text-xl md:text-2xl font-semibold text-blue-900 mb-6">
        Our Placement Partners
      </h2>

      {/* Slider */}
      <div className="overflow-hidden">
        <div className="flex items-center gap-10 animate-scroll whitespace-nowrap">

          {/* Logos */}
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="bg-white px-6 py-4 rounded-xl shadow-sm flex items-center justify-center min-w-[150px]"
            >
              <img
                src={logo}
                alt="logo"
                className="h-10 object-contain  transition duration-300"
              />
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Partners;