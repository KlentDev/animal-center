"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const GetInTouch: React.FC = () => {
  return (
    <section>
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        <div className="relative rounded-t-2xl overflow-hidden h-[500px] md:h-[600px] lg:h-[700px]">
          {/* Background Image */}
          <Image
            src="/images/getintouch/getintouch.png"
            alt="Pet healthcare background"
            fill
            priority
            className="object-cover object-center"
          />

          {/* Overlay Content */}
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center gap-8 px-4">
            <motion.h2
              className="text-white lg:text-52 md:text-40 text-3xl max-w-3xl font-medium leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              Your pet&apos;s health is our priority. Reach out for vaccines, bite care, and expert advice.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Link
                href="/contactus"
                className="bg-white py-4 px-8 rounded-full text-blue-500 hover:bg-blue-500 hover:text-white duration-300 font-semibold shadow-lg hover:scale-105 transition-transform"
              >
                Book a Consultation
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Marquee Banner */}
        <div className="w-full py-5 bg-blue-500 rounded-b-2xl overflow-hidden relative mt-0">
          <motion.div
            className="flex items-center gap-40 whitespace-nowrap"
            animate={{ x: ["100%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          >
            {[
              "GET FREE VACCINE CHECKUPS — PROTECT YOUR PET TODAY!",
              "EXPERT ANIMAL BITE CARE — SAFE, TRUSTED, COMPASSIONATE.",
              "24/7 HEALTH SUPPORT FOR YOUR PET — WE’RE HERE FOR YOU!",
              "VISIT OUR CLINIC OR CHAT WITH OUR PET CARE TEAM NOW!",
            ].map((text, index) => (
              <p
                key={index}
                className="text-white relative after:absolute after:w-20 after:h-px after:bg-white after:top-3 after:-right-32 font-semibold drop-shadow-md"
              >
                {text}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
