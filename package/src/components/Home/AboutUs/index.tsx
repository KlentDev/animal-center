"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { aboutUs } from "@/app/api/aboutUs";

const AboutUsSection: React.FC = () => {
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
    <section className="py-20">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Carousel Section */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Carousel
              setApi={setApi}
              opts={{
                loop: true,
              }}
            >
              <CarouselContent>
                {aboutUs.map((item, index) => (
                  <CarouselItem key={index}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: index * 0.2 }}
                    >
                      <Image
                        src={item.scr}
                        alt={item.alt}
                        width={680}
                        height={530}
                        className="rounded-2xl w-full h-540 object-cover"
                        unoptimized
                      />
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            {/* Dots */}
            <div className="absolute left-1/2 transform -translate-x-1/2 bg-black/50 rounded-full py-2 px-4 bottom-8 flex gap-2">
              {Array.from({ length: count }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    current === index + 1 ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            className="flex flex-col gap-8 relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <p className="text-sky-500 font-semibold flex items-center gap-2 text-base">
                <Icon icon="mdi:paw" className="text-2xl animate-bounce" />
                About Animal Center
              </p>
              <h2 className="text-40 lg:text-52 font-bold text-dark dark:text-white leading-tight">
                Compassionate Care
              </h2>
              <div className="flex items-center gap-2.5 mt-2">
                <Icon
                  icon="mdi:map-marker-radius"
                  width={24}
                  height={24}
                  className="text-dark/50 dark:text-white/50"
                />
                <p className="text-dark/50 dark:text-white/50 text-sm">
                  Located at the heart of your community — ready to serve.
                </p>
              </div>
            </div>

            <p className="text-base text-dark/70 dark:text-white/60 leading-relaxed">
              At Animal Center, we prioritize the health and safety of both pets
              and people by providing expert treatment for animal bites, timely
              vaccinations, and long-term care guidance. Our compassionate staff
              is committed to helping every animal recover and thrive.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: "mdi:medical-bag", label: "Emergency Treatment" },
                { icon: "mdi:syringe", label: "Rabies Vaccinations" },
                { icon: "mdi:account-heart", label: "Friendly Staff" },
                { icon: "mdi:calendar-check", label: "Regular Checkups" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-4 p-2 rounded-lg hover:bg-sky-100 dark:hover:bg-white/10 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="bg-sky-100 dark:bg-white/10 p-3 rounded-lg">
                    <Icon icon={item.icon} className="text-sky-500 text-xl" />
                  </div>
                  <h6 className="text-dark dark:text-white text-base font-medium">
                    {item.label}
                  </h6>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-end mt-4">
              <Link
                href="/pages/about"
                className="py-4 px-8 bg-sky-500 hover:bg-sky-600 transition duration-300 text-white font-semibold rounded-full shadow-md hover:shadow-lg"
              >
                Read More
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
