"use client";

import * as React from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { testimonials } from "@/app/api/testimonial";

const Testimonial: React.FC = () => {
  const [api, setApi] = React.useState<CarouselApi | undefined>(undefined);
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const handleDotClick = (index: number) => {
    if (api) api.scrollTo(index);
  };

  return (
    <section
      className="bg-[#1C1C1C] relative overflow-hidden py-20"
      id="testimonial"
    >
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center items-center gap-2 mb-3">
            <Icon
              icon="ph:paw-print-fill"
              className="text-2xl text-blue-500 animate-bounce"
            />
            <p className="text-white text-base font-semibold tracking-wide">
              Testimonials
            </p>
          </div>
          <h2 className="lg:text-52 text-40 font-medium text-white leading-tight">
            What Pet Parents Say About Us
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto mt-2">
            Hear how we’ve helped pets recover, stay protected, and live
            healthier lives — one paw at a time.
          </p>
        </motion.div>

        {/* Carousel Content */}
        <Carousel setApi={setApi} opts={{ loop: true }}>
          <CarouselContent>
            {testimonials.map((item, index) => (
              <CarouselItem key={index} className="mt-9">
                <motion.div
                  className="lg:flex items-center gap-10 bg-[#2A2A2A] rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-500"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  {/* Review Section */}
                  <div className="flex-1 space-y-6">
                    <Icon
                      icon="ph:quote-fill"
                      width={36}
                      height={36}
                      className="text-blue-500"
                    />
                    <h4 className="text-white text-xl lg:text-2xl font-medium leading-relaxed">
                      &quot;{item.review}&quot;
                    </h4>
                    <div className="flex items-center gap-4 mt-6">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={64}
                        height={64}
                        className="rounded-full border-2 border-blue-500 object-cover"
                        unoptimized
                      />
                      <div>
                        <h6 className="text-white font-semibold text-lg">
                          {item.name}
                        </h6>
                        <p className="text-white/50 text-sm">{item.position}</p>
                      </div>
                    </div>
                  </div>

                  {/* Image (hidden on small screens) */}
                  <motion.div
                    className="hidden lg:block flex-shrink-0"
                    initial={{ scale: 0.95 }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={300}
                      height={300}
                      className="rounded-2xl object-cover shadow-lg"
                      unoptimized
                    />
                  </motion.div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Carousel Dots */}
        <div className="mt-10 flex justify-center gap-3">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                current === index + 1
                  ? "bg-blue-500"
                  : "bg-white/30 hover:bg-blue-500/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* See More Button */}
        <div className="mt-8 flex justify-center">
          <a
            href="/pages/testimonials"
            className="inline-block px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-300"
          >
            See more
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
