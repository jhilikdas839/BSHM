import React from "react";

const programs = [
  {
    title: "Masters in Hotel Management / Hospitality & Tourism",
    image: "https://i.pinimg.com/736x/bc/73/fe/bc73fe21fc3897dd02a432521346afce.jpg",
    desc: "Advanced course focusing on hotel operations, tourism management, leadership, and business skills in the hospitality industry.",
    duration: "2 Years",
    eligibility: "Graduation",
    careers: "Hotel Manager, Operations Manager, Tourism Manager, Resort Manager, Hospitality Consultant",
  },
  {
    title: "Bachelor in Hotel Management",
    image: "https://i.pinimg.com/736x/fb/4b/01/fb4b01a456654f133847c02fba314576.jpg",
    desc: "Comprehensive program covering food production, housekeeping, front office, and hospitality services.",
    duration: "3 Years",
    eligibility: "Higher Secondary (10+2)",
    careers: "Hotel Executive, Chef, Front Office Manager, Cruise Staff, Airline Catering Staff",
  },
  {
    title: "Advance Diploma in Hotel Management",
    image: "https://i.pinimg.com/736x/62/b7/09/62b709e9f4a184dc70432d5597799033.jpg",
    desc: "Skill-based course focusing on practical hotel management and service training.",
    duration: "2 Years",
    eligibility: "Higher Secondary",
    careers: "Supervisor, Hotel Staff, Kitchen Executive, Housekeeping Supervisor",
  },

  {
    title: "Diploma in Hotel Management",
    image: "https://i.pinimg.com/1200x/76/f7/62/76f762a1c459073ff479d1ddc9d88618.jpg",
    desc: "Basic training in hospitality operations with focus on industry-ready skills.",
    duration: "1 Year",
    eligibility: "Higher Secondary",
    careers: "Hotel Assistant, Receptionist, Steward, Kitchen Helper",
  },



   {
    title: "Food Production / Housekeeping / Reception",
    image: "https://i.pinimg.com/736x/26/77/e2/2677e2f0b0f2cc2a30cd0e2b07193bb2.jpg",
    desc: "Short-term practical courses for specific roles in the hospitality sector.",
    duration: "6 Months",
    eligibility: "Higher Secondary",
    careers: "Chef Assistant, Housekeeping Staff, Front Desk Executive",
  },




  {
    title: "Bachelor in Hospital Management",
    image: "https://i.pinimg.com/736x/b9/31/d0/b931d00719653edac4e30a48a9b2f730.jpg",
    desc: "Focuses on hospital administration, healthcare services, and management systems.",
    duration: "3 Years",
    eligibility: "Higher Secondary",
    careers: "Hospital Administrator, Healthcare Manager, Clinic Manager, Medical Office Manager",
  },
];

const Programs = () => {
  return (
    <div className="w-full bg-gray-100 py-12 px-4">

      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-8 text-center">
        Culinary Programs Offered
      </h2>

      {/* Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">

        {programs.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300"
          >
            
            {/* Image */}
            <img
              src={item.image}
              alt=""
              className="w-full h-52 object-cover"
            />

            {/* Content */}
            <div className="p-5">

              {/* Title Badge */}
              <div className="inline-block bg-red-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-3">
                {item.title}
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">
                {item.desc}
              </p>

              {/* Details */}
              <p className="text-sm text-gray-800 mb-1">
                <strong>Duration:</strong> {item.duration}
              </p>
              <p className="text-sm text-gray-800 mb-1">
                <strong>Eligibility:</strong> {item.eligibility}
              </p>
              <p className="text-sm text-gray-800 mb-4">
                <strong>Career:</strong> {item.careers}
              </p>

              {/* Button */}
              <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium transition hover:scale-105">
                🔐 Unlock Fees for 2026 Admission
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Programs;