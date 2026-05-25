"use client";

import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import Link from "next/link";
import { Container } from "../layout/Container";
import { SectionHeader } from "../layout/SectionHeader";
import { Card, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { adverts } from "@/data/adverts";

export function FeaturedAdverts() {
  const featuredAdverts = adverts.filter(a => a.featured).slice(0, 3);

  return (
    <section className="py-24 bg-gray-50">
      <Container>
        <div className="flex items-end justify-between mb-12">
          <SectionHeader 
            title="Featured Opportunities" 
            className="mb-0"
          />
          <Link 
            href="/adverts" 
            className="text-blue-500 font-medium hover:underline mb-2"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredAdverts.map((advert, i) => (
            <motion.div
              key={advert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href="/login" className="group block">
                <Card className="overflow-hidden border-none shadow-sm group-hover:shadow-lg group-hover:-translate-y-1 transition-all duration-300">
                  <div className="relative h-48 bg-gradient-to-br from-blue-100 to-blue-50 overflow-hidden">
                    {/* Pattern Overlay */}
                    <div className="absolute inset-0 opacity-10">
                      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <pattern id={`pattern-${advert.id}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M10 0L20 10L10 20L0 10Z" fill="#3B82F6" />
                        </pattern>
                        <rect width="100%" height="100%" fill={`url(#pattern-${advert.id})`} />
                      </svg>
                    </div>

                    {/* Featured Badge */}
                    <div className="absolute top-4 left-4">
                      <motion.div
                        animate={{
                          scale: [1, 1.05, 1],
                          opacity: [1, 0.8, 1],
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Badge variant="accent">FEATURED</Badge>
                      </motion.div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-blue-500/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6 text-center">
                      <Lock className="w-8 h-8 mb-2" />
                      <p className="font-medium">Login to access full details</p>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <Badge variant="primary" className="mb-3">
                      {advert.category}
                    </Badge>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-1">
                      {advert.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-2">
                      {advert.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
