import React, { useState } from "react";

const faqs = [
  {
    question: "Is Indian BSHM a government-approved institute?",
    answer: "Yes, Indian BSHM is recognized and follows industry standards for hospitality and culinary education.",
  },
  {
    question: "What courses are offered at Indian BSHM?",
    answer: "We offer Diploma, Bachelor's, and Master's programs in Culinary & Hospitality Management.",
  },
  {
    question: "What is the eligibility for admission?",
    answer: "Eligibility varies by course, but generally 10th, 12th, or graduation is required depending on the program.",
  },
  {
    question: "Does Indian BSHM provide placement assistance?",
    answer: "Yes, we provide 100% placement assistance with top hospitality brands.",
  },
  {
    question: "Are internships included in the course?",
    answer: "Yes, internships are an integral part of our programs for real-world experience.",
  },
  {
    question: "Is scholarship available for students?",
    answer: "Yes, scholarships are available for eligible students based on merit and criteria.",
  },
  {
    question: "How can I apply for admission?",
    answer: "You can apply online through our website or contact our admission team directly.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-gray-100 py-16 px-4">

      {/* Title */}
      <h2 className="text-center text-2xl md:text-3xl font-bold text-blue-900 mb-10">
        Frequently Asked Questions (FAQs)
      </h2>

      {/* FAQ List */}
      <div className="max-w-3xl mx-auto space-y-4">

        {faqs.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm overflow-hidden transition"
          >
            
            {/* Question */}
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-5 py-4 text-left text-blue-900 font-medium"
            >
              {item.question}
              <span className="text-xl">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            {/* Answer */}
            <div
              className={`px-5 text-gray-600 text-sm transition-all duration-300 ${
                activeIndex === index
                  ? "max-h-40 py-3"
                  : "max-h-0 overflow-hidden"
              }`}
            >
              {item.answer}
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default FAQ;