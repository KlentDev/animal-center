"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link"; // <-- Import Link for navigation
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ: React.FC = () => {
  return (
    <section id="faqs" className="py-20">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <motion.div
            className="mx-auto lg:mx-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="/images/faqs/faq-image.png"
              alt="Pet healthcare illustration"
              width={680}
              height={644}
              className="w-full rounded-2xl object-cover shadow-lg"
              unoptimized
            />
          </motion.div>

          {/* FAQ Text Section */}
          <motion.div
            className="lg:px-12 flex flex-col gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sky-500 text-base font-semibold flex items-center gap-2 mb-2">
              <Icon icon="mdi:paw" className="text-2xl animate-bounce" />
              Pet Health FAQs
            </p>

            <h2 className="text-40 lg:text-52 font-semibold text-dark dark:text-white leading-tight mb-4">
              Your Questions, Answered by Trusted Vets
            </h2>

            <p className="text-dark/60 dark:text-white/60 mb-6">
              Unsure about vaccinations, wellness visits, or emergency care?
              Here are the answers to our most frequently asked questions at
              Animal Center.
            </p>

            <Accordion
              type="single"
              defaultValue="item-1"
              collapsible
              className="w-full flex flex-col gap-4"
            >
              {[
                {
                  value: "item-1",
                  question: "1. What vaccines are essential for pets?",
                  answer:
                    "Dogs should receive rabies, distemper, parvo, and adenovirus vaccines. Cats typically require FVRCP and rabies. Your vet will create a personalized schedule based on your pet’s needs.",
                },
                {
                  value: "item-2",
                  question: "2. How often should I visit the vet?",
                  answer:
                    "We recommend wellness checkups every 6–12 months. For growing puppies/kittens or senior pets, more frequent visits may be advised to monitor health and adjust care plans.",
                },
                {
                  value: "item-3",
                  question: "3. Are vaccines safe for young pets?",
                  answer:
                    "Yes, starting at 6–8 weeks old, puppies and kittens need vaccines to build immunity. All shots are administered carefully based on age, breed, and health status.",
                },
                {
                  value: "item-4",
                  question: "4. What emergency services do you offer?",
                  answer:
                    "During regular hours, we provide emergency wound care, bite management, and urgent treatments. For after-hours care, we refer to trusted 24/7 animal clinics.",
                },
              ].map((item) => (
                <motion.div
                  key={item.value}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <AccordionItem value={item.value}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>

            {/* See More Button */}
            <div className="mt-8 flex justify-end">
              <a
                href="/pages/faqs"
                className="inline-block px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-300"
              >
                See more
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
