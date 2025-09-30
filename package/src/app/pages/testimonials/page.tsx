"use client";

import { testimonials } from "@/app/api/testimonial";
import TestimonialModal from "@/components/ui/modal";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useState } from "react";

export default function TestimonialsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleTestimonials, setVisibleTestimonials] = useState(6);

  const services = [
    "all",
    "Grooming",
    "Veterinary Checkup",
    "Emergency Care",
    "Adoption",
    "Dental Care",
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTestimonials =
    activeFilter === "all"
      ? testimonials
      : testimonials.filter(
          (testimonial) => testimonial.service === activeFilter
        );

  const displayedTestimonials = filteredTestimonials.slice(
    0,
    visibleTestimonials
  );

  const loadMore = () => {
    setVisibleTestimonials((prev) => prev + 6);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Icon
        key={index}
        icon={index < rating ? "mdi:star" : "mdi:star-outline"}
        className={`text-lg ${
          index < rating ? "text-amber-500" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="relative">
              <Icon
                icon="mdi:heart"
                className="text-2xl text-sky-500 animate-pulse"
              />
            </div>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400 tracking-wide uppercase">
              Happy Pets & Owners
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            What Our <span className="text-sky-500">Clients Say</span>
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover why thousands of pet owners trust us with their furry
            family members. Read real stories from our happy clients and their
            beloved pets.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-fade-in-up">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="text-2xl lg:text-3xl font-bold text-sky-600 dark:text-sky-400 mb-2">
              1,000+
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Happy Clients
            </div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="text-2xl lg:text-3xl font-bold text-sky-600 dark:text-sky-400 mb-2">
              4.9/5
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Average Rating
            </div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="text-2xl lg:text-3xl font-bold text-sky-600 dark:text-sky-400 mb-2">
              98%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Would Recommend
            </div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="text-2xl lg:text-3xl font-bold text-sky-600 dark:text-sky-400 mb-2">
              5 Years
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Trusted Service
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in-up">
          {services.map((service) => (
            <button
              key={service}
              onClick={() => {
                setActiveFilter(service);
                setVisibleTestimonials(6);
              }}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${
                activeFilter === service
                  ? "bg-sky-500 text-white shadow-lg"
                  : "bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-sky-100 dark:hover:bg-sky-900/30"
              } shadow-sm hover:shadow-md border border-gray-200 dark:border-gray-700`}
            >
              {service === "all" ? "All Services" : service}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedTestimonials.map((testimonial, index) => (
            <div
              key={index}
              className="animate-fade-in-up bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Review Text */}
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed italic">
                &quot;{testimonial.review}&quot;
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-sky-600 dark:text-sky-400 mb-1">
                    {testimonial.position}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <Icon icon="mdi:paw" className="text-amber-500" />
                    <span>{testimonial.pet}</span>
                    <span>•</span>
                    <span>{testimonial.service}</span>
                  </div>
                </div>
              </div>

              {/* Service Badge */}
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <span className="inline-block px-3 py-1 bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 rounded-full text-xs font-medium">
                  {testimonial.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visibleTestimonials < filteredTestimonials.length && (
          <div className="text-center animate-fade-in-up">
            <button
              onClick={loadMore}
              className="px-8 py-4 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-3 mx-auto"
            >
              <Icon icon="mdi:refresh" width={20} height={20} />
              Load More Testimonials
            </button>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 animate-fade-in-up">
          <div className="bg-gradient-to-r from-sky-500 to-blue-500 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Share Your Experience?
            </h2>
            <p className="text-sky-100 text-lg mb-8 max-w-2xl mx-auto">
              Join our family of happy pet owners and experience the Animal Care
              Center difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book">
                <button className="px-8 py-4 bg-white text-sky-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl">
                  <Icon icon="mdi:calendar" width={20} height={20} />
                  Book Appointment
                </button>
              </Link>

              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-sky-600 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <Icon icon="mdi:message-text" width={20} height={20} />
                Share Your Story
              </button>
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

        .animate-fade-in-up:nth-child(1) {
          animation-delay: 0.1s;
        }
        .animate-fade-in-up:nth-child(2) {
          animation-delay: 0.2s;
        }
        .animate-fade-in-up:nth-child(3) {
          animation-delay: 0.3s;
        }
        .animate-fade-in-up:nth-child(4) {
          animation-delay: 0.4s;
        }
      `}</style>

      <TestimonialModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
