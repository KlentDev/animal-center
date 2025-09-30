"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  return (
    <section className="!py-0 relative overflow-hidden">
      <div className="bg-gradient-to-b from-skyblue via-lightskyblue dark:via-[#4298b0] to-white/10 dark:to-black/10 relative">
        <div className="container max-w-8xl mx-auto px-5 2xl:px-0 pt-32 md:pt-60 md:pb-68">
          {/* Hero Text */}
          <motion.div
            className="relative z-10 text-center md:text-left text-white dark:text-dark"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-base font-medium flex items-center justify-center md:justify-start gap-2">
              <span className="animate-bounce">🩺</span> Animal Bite Care
            </p>
            <h1 className="text-6xl sm:text-9xl font-semibold -tracking-wider md:max-w-45p mt-4 mb-6">
              Bringing Quality Care Closer to You
            </h1>
            <div className="flex flex-col xs:flex-row justify-center md:justify-start gap-4 mt-6">
              <Link
                href="/book"
                className="px-8 py-4 border border-white dark:border-dark bg-white dark:bg-dark text-dark dark:text-white font-semibold rounded-full text-base relative overflow-hidden group transition-all duration-300"
              >
                <span className="absolute inset-0 bg-white dark:bg-dark opacity-0 group-hover:opacity-20 transition duration-300 rounded-full"></span>
                Book Appointment
              </Link>
              <Link
                href="/services/all-services"
                className="px-8 py-4 border border-white dark:border-dark bg-transparent text-white dark:text-dark font-semibold rounded-full text-base relative overflow-hidden group transition-all duration-300"
              >
                <span className="absolute inset-0 bg-white dark:bg-dark opacity-0 group-hover:opacity-20 transition duration-300 rounded-full"></span>
                View Services
              </Link>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="hidden md:block absolute -top-2 -right-1"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, type: "spring", stiffness: 80 }}
          >
            <Image
              src="/images/hero/heroBanner2.png"
              alt="Animal Bite Clinic Illustration"
              width={1082}
              height={1016}
              unoptimized
              priority={false}
            />
          </motion.div>
        </div>

        {/* Feature Highlights */}
        <motion.div
          className="md:absolute bottom-0 md:-right-68 xl:right-0 bg-white dark:bg-black py-12 px-8 mobile:px-16 md:pl-16 md:pr-[295px] rounded-2xl md:rounded-none md:rounded-tl-2xl mt-24 shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 md:flex gap-16 md:gap-24 text-black dark:text-white sm:text-center">
            <Feature
              light="/images/hero/injection.png"
              dark="/images/hero/injection(1).png"
              label="Rabies Vaccines"
            />
            <Feature
              light="/images/hero/pill.png"
              dark="/images/hero/pill(1).png"
              label="Vitamins"
            />
            <Feature
              light="/images/hero/band-aid.png"
              dark="/images/hero/band-aid(1).png"
              label="Wound Care"
            />
            <motion.div
              className="flex flex-col sm:items-center gap-3"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <p className="text-2xl sm:text-3xl font-medium flex items-center gap-2">
                <span className="text-green-500">✔</span> Walk-ins & Appointments
              </p>
              <p className="text-sm sm:text-base text-black/50 dark:text-white/50">
                Flexible Clinic Hours
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Reusable Feature Icon Block
const Feature = ({ light, dark, label }: { light: string; dark: string; label: string }) => (
  <motion.div
    className="flex flex-col sm:items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300"
    whileHover={{ scale: 1.05 }}
  >
    <Image src={light} alt={label} width={32} height={32} className="block dark:hidden" unoptimized />
    <Image src={dark} alt={label} width={32} height={32} className="hidden dark:block" unoptimized />
    <p className="text-sm sm:text-base font-normal">{label}</p>
  </motion.div>
);

export default Hero;
