"use client";

import Image from "next/image";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { motion } from "framer-motion";

const Categories = () => {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0 relative z-10">
        <div className="grid grid-cols-12 items-center gap-12">
          {/* Intro Text */}
          <motion.div
            className="lg:col-span-6 col-span-12"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-sky-500 text-base font-semibold flex gap-2.5 items-center">
              <Icon icon="mdi:paw" className="text-2xl animate-bounce" />
              Our Services
            </p>
            <h2 className="lg:text-52 text-40 font-medium leading-tight text-dark dark:text-white mt-4 mb-3">
              Compassionate Animal Care, All in One Place
            </h2>
            <p className="text-dark/60 dark:text-white/60 text-lg">
              From gentle grooming and expert vet consultations to adoptions and
              emergency support, we’re here for every stage of your pet’s life.
            </p>
            <div className="mt-8 flex gap-4 flex-wrap">
              <Link
                href="/services/all-services"
                className="py-4 px-8 bg-transparent border border-sky-500 hover:bg-sky-500 hover:text-white text-sky-500 text-base font-semibold rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
              >
                View All Services
              </Link>
            </div>
          </motion.div>

          {/* Service Cards */}
          {[
            {
              href: "/services/pet-grooming",
              image: "/images/categories/1.png",
              title: "Pet Grooming",
              description:
                "Pamper your pets with stress-free baths, trims, and coat care by our experienced groomers.",
              col: "lg:col-span-6 col-span-12",
            },
            {
              href: "/services/veterinary",
              image: "/images/categories/2.png",
              title: "Veterinary Care",
              description:
                "Professional checkups, diagnostics, vaccinations, and health monitoring from licensed vets.",
              col: "lg:col-span-6 col-span-12",
            },
            {
              href: "/services/adoption",
              image: "/images/categories/4.png",
              title: "Adoption Center",
              description:
                "Change a life—adopt a pet in need and provide them with a forever home filled with love.",
              col: "lg:col-span-3 col-span-6",
            },
            {
              href: "/services/emergency",
              image: "/images/categories/3.png",
              title: "Emergency Care",
              description:
                "24/7 emergency care for animal bites, trauma, and urgent medical situations.",
              col: "lg:col-span-3 col-span-6",
            },
          ].map((service, idx) => (
            <motion.div
              key={service.href}
              className={`${service.col}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Reusable Card Component
const ServiceCard = ({
  href,
  image,
  title,
  description,
}: {
  href: string;
  image: string;
  title: string;
  description: string;
}) => (
  <motion.div
    className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300"
    whileHover={{ scale: 1.03 }}
  >
    <Link href={href}>
      <Image
        src={image}
        alt={title}
        width={400}
        height={300}
        className="w-full h-[400px] object-cover aspect-[16/10]"
        unoptimized
      />
    </Link>
    <Link
      href={href}
      className="absolute w-full h-full top-full group-hover:top-0 duration-500 bg-gradient-to-b from-black/0 to-black/80 flex flex-col justify-between pl-10 pb-10 rounded-2xl"
    >
      <div className="flex justify-end mt-6 mr-6">
        <div className="bg-white text-dark rounded-full w-fit p-4 shadow-md">
          <Icon icon="ph:arrow-right" width={24} height={24} />
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <h3 className="text-white text-2xl font-semibold">{title}</h3>
        <p className="text-white/80 text-base leading-6">{description}</p>
      </div>
    </Link>
  </motion.div>
);

export default Categories;
