"use client";

import { motion } from "framer-motion";
import { Container } from "../layout/Container";
import { Button } from "../ui/Button";
import Link from "next/link";

export function CtaStrip() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500" />
      
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              x: [0, 50, 0],
              y: [0, 30, 0],
              rotate: [0, 45, 0],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-64 h-64 border-2 border-blue-400 rounded-3xl"
            style={{
              left: `${i * 25}%`,
              top: `${(i % 2) * 40}%`,
            }}
          />
        ))}
      </div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            Ready to Grow Your Business Network?
          </h2>
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Join hundreds of Imo State business owners already connecting, collaborating, and thriving together.
          </p>
          <Link href="/login">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 border-none shadow-lg">
              Join Our Network Today
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
