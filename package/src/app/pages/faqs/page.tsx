"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";

const faqs = [
  {
    question: "How do I schedule a vet appointment?",
    answer:
      "You can schedule an appointment by clicking the 'Book Appointment' button on our homepage or contacting us directly via phone or email.",
  },
  {
    question: "What are your adoption procedures?",
    answer:
      "Our adoption process includes filling out an application form, a home visit, and a meet-and-greet with your prospective pet to ensure a perfect match.",
  },
  {
    question: "Do you offer emergency veterinary care?",
    answer:
      "Yes, we provide 24/7 emergency veterinary services. Please call our emergency hotline immediately if your pet needs urgent care.",
  },
  {
    question: "What grooming services do you offer?",
    answer:
      "Our grooming services include baths, haircuts, nail trims, ear cleaning, and more, tailored to your pet's breed and needs.",
  },
  {
    question: "How can I volunteer or donate?",
    answer:
      "We welcome volunteers and donations! Visit our Contact Us page to find out how you can support our mission.",
  },
];

export default function FAQsPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-20">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            Frequently Asked <span className="text-sky-500">Questions</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto leading-relaxed">
            Find quick answers to common questions about our services, adoption, and care. Still have questions? Contact us below!
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 cursor-pointer"
              onClick={() => toggleFAQ(index)}
              aria-expanded={activeIndex === index}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") toggleFAQ(index);
              }}
            >
              <div className="flex items-center justify-between px-6 py-5 select-none">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {faq.question}
                </h3>
                <Icon
                  icon={activeIndex === index ? "mdi:chevron-up" : "mdi:chevron-down"}
                  className="text-sky-500"
                  width={24}
                  height={24}
                />
              </div>

              <div
                className={`px-6 pb-6 text-gray-700 dark:text-gray-300 transition-all duration-300 ease-in-out overflow-hidden ${
                  activeIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
                style={{ transitionProperty: "max-height, opacity" }}
              >
                <p className="leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center animate-fade-in-up">
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-4">
            Need More Help?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto">
            Our team is ready to assist you with any questions or concerns.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 max-w-sm mx-auto">
            <div className="flex justify-end">
          <a
            href="/contactus"
            className="inline-block px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
