"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "../layout/Container";
import { SectionHeader } from "../layout/SectionHeader";
import { cn } from "@/lib/utils";

const committees = [
  {
    name: "Business Development Committee",
    chair: "Mr. Oluchi Egbuna",
    description: "Focuses on identifying business opportunities, partnerships, and growth initiatives for members.",
  },
  {
    name: "Membership & Outreach Committee",
    chair: "Mrs. Amara Obi",
    description: "Drives member recruitment, onboarding, and retention across all chapters.",
  },
  {
    name: "Events & Programs Committee",
    chair: "Mr. Kelechi Nwosu",
    description: "Plans and executes our annual summit, workshops, and networking events.",
  },
  {
    name: "Welfare & Support Committee",
    chair: "Mrs. Ifeyinwa Madu",
    description: "Provides assistance and resources to members in need, fostering a culture of care.",
  },
  {
    name: "Diaspora Relations Committee",
    chair: "Dr. Emeka Opara (UK Chapter)",
    description: "Coordinates activities and communication across our international chapters.",
  },
];

export function CommitteesAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <Container>
        <SectionHeader title="Committees & Support" centered />
        
        <div className="max-w-3xl mx-auto mt-12 border-t border-gray-100">
          {committees.map((committee, i) => (
            <div key={i} className="border-b border-gray-100">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className={cn(
                  "w-full py-6 flex items-center justify-between text-left transition-all hover:bg-blue-50/30 px-4 rounded-lg",
                  openIndex === i && "bg-blue-50/50"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-1 h-6 bg-blue-500 rounded-full transition-opacity",
                    openIndex === i ? "opacity-100" : "opacity-0"
                  )} />
                  <span className={cn(
                    "text-lg font-semibold transition-colors",
                    openIndex === i ? "text-blue-600" : "text-gray-900"
                  )}>
                    {committee.name}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-9 pb-6">
                      <p className="text-blue-500 font-medium text-sm mb-2">
                        Chair: {committee.chair}
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        {committee.description}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
