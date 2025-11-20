'use client'
import React, { useState } from 'react';

export default function Questions() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How do I submit a service request?",
      answer: "To submit a service request, navigate to the 'New Request' section in the app. Fill out the required information including the type of service needed, location, and description of the issue. You can also attach photos if necessary. Once submitted, you'll receive a confirmation with a tracking number."
    },
    {
      question: "How can I track the status of my request?",
      answer: "You can track your request status in the 'My Requests' section. Each request shows its current status (pending, in progress, or completed), assigned personnel, and estimated completion time. You'll also receive push notifications for important updates."
    },
    {
      question: "Can I use the app without internet?",
      answer: "Limited functionality is available offline. You can view previously loaded requests and prepare new submissions, which will be sent automatically once you reconnect to the internet. However, real-time updates and new data require an active internet connection."
    },
    {
      question: "How do I receive emergency alerts?",
      answer: "Emergency alerts are sent via push notifications. Make sure notifications are enabled in your device settings. You can customize alert preferences in the app's settings menu to choose which types of emergencies you want to be notified about."
    },
    {
      question: "Is my personal information secure?",
      answer: "Yes, we use industry-standard encryption to protect your data. All information is transmitted securely and stored in compliance with data protection regulations. We never share your personal information with third parties without your explicit consent."
    },
    {
      question: "Can I report issues with photos?",
      answer: "Absolutely! When submitting a request, you can attach up to 5 photos to help illustrate the issue. This helps our team better understand and resolve your request more efficiently. Photos are compressed automatically to save storage space."
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen w-full p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 rounded-lg border border-zinc-800 overflow-hidden shadow-xl"
            style={{
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
            }}
          >
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-zinc-800 transition-colors"
            >
              <span className="text-white text-base sm:text-lg font-normal pr-4">
                {faq.question}
              </span>
              <span className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 text-lg sm:text-xl flex-shrink-0 ml-2 sm:ml-4 transition-all duration-300 ${
                openIndex === index ? 'rotate-180 bg-zinc-700' : 'rotate-0'
              }`}>
                {openIndex === index ? '−' : '+'}
              </span>
            </button>
            
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-2 bg-black">
                <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}