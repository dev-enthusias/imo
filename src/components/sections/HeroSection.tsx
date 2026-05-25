"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Container } from "../layout/Container";
import { Button } from "../ui/Button";
import Link from "next/link";

export function HeroSection() {
  const words = "Connecting Imo Entrepreneurs Across the Globe".split(" ");

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 opacity-[0.08] pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0L40 20L20 40L0 20Z" fill="#3B82F6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-pattern)" />
        </svg>
      </div>

      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 left-10 opacity-30 pointer-events-none hidden lg:block"
      >
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="4" fill="#3B82F6" />
          <circle cx="160" cy="40" r="4" fill="#3B82F6" />
          <circle cx="100" cy="100" r="6" fill="#3B82F6" />
          <circle cx="40" cy="160" r="4" fill="#3B82F6" />
          <circle cx="160" cy="160" r="4" fill="#3B82F6" />
          <line x1="40" y1="40" x2="100" y2="100" stroke="#3B82F6" strokeWidth="1" />
          <line x1="160" y1="40" x2="100" y2="100" stroke="#3B82F6" strokeWidth="1" />
          <line x1="40" y1="160" x2="100" y2="100" stroke="#3B82F6" strokeWidth="1" />
          <line x1="160" y1="160" x2="100" y2="100" stroke="#3B82F6" strokeWidth="1" />
        </svg>
      </motion.div>

      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-blue-500 font-sans font-medium tracking-wider uppercase text-sm mb-6"
          >
            Imo State Business Owners Association
          </motion.span>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 leading-tight mb-8">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: "easeOut",
                }}
                className="inline-block mr-[0.3em]"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            A thriving network of business owners and professionals from Imo State, building bridges across borders and fostering economic growth together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto">
              Join Our Network
            </Button>
            <Link href="/about" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Learn More
              </Button>
            </Link>
          </motion.div>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
