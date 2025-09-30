"use client";

import { useState, useRef } from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";

export default function ContactUs() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);

    // Reset form
    formRef.current?.reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Header */}
        <div className="mb-16 text-center animate-fade-in-up">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Icon
              icon="mdi:paw"
              className="text-2xl text-blue-500 animate-pulse"
            />
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400 tracking-wide uppercase">
              Get In Touch
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Let&apos;s Talk About <span className="text-blue-500">Paws</span>
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Ready to make a difference in an animal&apos;s life? We&apos;re here
            to guide you through adoption, volunteering, or any questions about
            pet care.
          </p>
        </div>

        {/* Contact Card + Form */}
        <div className="animate-slide-in-up">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-xl dark:shadow-gray-900/30 border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              {/* Left: Contact Card */}
              <div className="relative w-full lg:w-2/5 min-h-[400px] lg:min-h-[600px] group">
                <Image
                  src="/images/contactUs/contactUs.png"
                  alt="Animal Center Office"
                  fill
                  className="object-cover transition-transform duration-700"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                  <div className="space-y-6">
                    <div className="transform transition-transform duration-300 hover:translate-x-2">
                      <h5 className="text-2xl font-bold mb-3">
                        Our Door Is Always Open
                      </h5>
                      <p className="text-gray-200 text-sm leading-relaxed">
                        Whether you&apos;re looking to adopt, volunteer, donate,
                        or just want to say hello — we&apos;re here for you and
                        your future furry friend.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        icon: "ph:phone",
                        text: "+63 912 345 6789",
                        href: "tel:+639123456789",
                      },
                      {
                        icon: "ph:envelope-simple",
                        text: "support@animalcenter.org",
                        href: "mailto:support@animalcenter.org",
                      },
                      {
                        icon: "ph:map-pin",
                        text: "123 Paw Street, Pet City, PH",
                        href: "#",
                      },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition-all duration-300 transform hover:translate-x-2 cursor-pointer group/item"
                      >
                        <div className="p-2 bg-white/10 rounded-lg group-hover/item:bg-blue-500 transition-colors">
                          <Icon icon={item.icon} width={20} height={20} />
                        </div>
                        <span className="text-sm text-gray-200 group-hover/item:text-white transition-colors">
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Form */}
              <div className="flex-1 p-8 md:p-12">
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm transition-all duration-200"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm transition-all duration-200"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm transition-all duration-200"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm resize-none transition-all duration-200"
                      placeholder="Tell us how we can help you and your future pet..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Icon icon="mdi:send" width={16} height={16} />
                      </>
                    )}
                  </button>
                </form>

                {/* Social Links */}
                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 text-center">
                    Follow our journey with animals
                  </p>
                  <div className="flex justify-center gap-6">
                    {[
                      { icon: "mdi:facebook", href: "https://facebook.com", color: "hover:text-blue-600" },
                      { icon: "mdi:instagram", href: "https://instagram.com", color: "hover:text-pink-600" },
                      { icon: "ic:baseline-tiktok", href: "https://tiktok.com", color: "hover:text-gray-900 dark:hover:text-white" },
                      { icon: "mdi:youtube", href: "https://youtube.com", color: "hover:text-red-600" },
                    ].map((social, index) => (
                      <Link
                        key={index}
                        href={social.href}
                        target="_blank"
                        className={`p-3 bg-gray-100 dark:bg-gray-700 rounded-xl text-gray-600 dark:text-gray-400 ${social.color} transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg`}
                      >
                        <Icon icon={social.icon} width={20} height={20} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-in-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out; }
        .animate-slide-in-up { animation: slide-in-up 0.8s ease-out; }
      `}</style>
    </div>
  );
}
