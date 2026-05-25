"use client";

import { motion } from "framer-motion";
import { Container } from "../layout/Container";
import { SectionHeader } from "../layout/SectionHeader";
import { executives } from "@/data/executives";

export function LeadershipGrid() {
  return (
    <section className="py-24 bg-gray-50">
      <Container>
        <SectionHeader title="Our Leadership" centered />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-16">
          {executives.map((person, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg mb-6">
                {person.initials}
              </div>
              <h3 className="text-xl font-serif font-semibold text-gray-900 mb-1">
                {person.name}
              </h3>
              <p className="text-blue-500 font-medium text-sm mb-4">
                {person.position}
              </p>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                {person.bio}
              </p>
              
              <div className="flex gap-3 mt-6">
                {[1, 2, 3].map((_, j) => (
                  <div key={j} className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-400 hover:bg-blue-100 transition-colors cursor-pointer">
                    <div className="w-4 h-4 rounded-sm border-2 border-current" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
