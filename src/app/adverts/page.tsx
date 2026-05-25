"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { adverts } from "@/data/adverts";
import { motion } from "framer-motion";
import { Lock, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "Events", "Opportunities", "Services", "Products", "Announcements"];

export default function AdvertsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const filteredAdverts = adverts.filter(
    (a) => activeCategory === "All" || a.category === activeCategory
  );

  const featuredHero = adverts.find(a => a.featured && a.category === "Events") || adverts[0];

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-blue-50 py-16">
          <Container>
            <nav className="flex mb-4 text-sm font-medium text-gray-400">
              <span>Home</span>
              <span className="mx-2">{">"}</span>
              <span className="text-gray-700">Adverts</span>
            </nav>
            <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Notice Board & Adverts
            </h1>
            <p className="text-gray-600 max-w-2xl">
              Discover opportunities from fellow members. Login to access full details and connect.
            </p>
          </Container>
        </section>

        <section className="py-16 bg-white">
          <Container>
            {/* Featured Hero Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-16"
            >
              <Card 
                onClick={() => setIsModalOpen(true)}
                className="overflow-hidden border-gray-100 shadow-md hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 min-h-[400px]">
                  <div className="lg:col-span-3 relative bg-gradient-to-br from-blue-100 to-blue-50">
                    <div className="absolute inset-0 opacity-10">
                      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <pattern id="hero-advert-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M20 0L40 20L20 40L0 20Z" fill="#3B82F6" />
                        </pattern>
                        <rect width="100%" height="100%" fill="url(#hero-advert-pattern)" />
                      </svg>
                    </div>
                    <div className="absolute top-6 left-6">
                      <Badge variant="accent" className="px-4 py-1.5 text-sm animate-pulse">
                        FEATURED
                      </Badge>
                    </div>
                  </div>
                  <div className="lg:col-span-2 p-8 md:p-12 flex flex-col justify-center">
                    <Badge variant="primary" className="w-fit mb-4">
                      {featuredHero.category}
                    </Badge>
                    <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                      {featuredHero.title}
                    </h3>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                      {featuredHero.description}
                    </p>
                    <div className="flex items-center gap-2 text-blue-500 font-semibold group-hover:translate-x-1 transition-transform">
                      <Lock className="w-5 h-5" />
                      <span>Login to Register</span>
                    </div>
                    <p className="mt-6 text-sm text-gray-400">
                      Posted on {featuredHero.date}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Filters */}
            <div className="flex items-center gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-6 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                    activeCategory === cat
                      ? "bg-blue-500 text-white shadow-md"
                      : "bg-white border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-500"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAdverts.map((advert, i) => (
                <motion.div
                  key={advert.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <Card 
                    onClick={() => setIsModalOpen(true)}
                    className="h-full overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
                  >
                    <div className="h-48 bg-gradient-to-br from-blue-50 to-gray-50 relative">
                      <div className="absolute inset-0 opacity-5">
                        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                          <pattern id={`grid-pattern-${advert.id}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                            <path d="M10 0L20 10L10 20L0 10Z" fill="#3B82F6" />
                          </pattern>
                          <rect width="100%" height="100%" fill={`url(#grid-pattern-${advert.id})`} />
                        </svg>
                      </div>
                      {advert.featured && (
                        <div className="absolute top-3 right-3">
                          <Badge variant="accent">FEATURED</Badge>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-blue-500/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4 text-center">
                        <Lock className="w-6 h-6 mb-2" />
                        <span className="text-sm font-medium">Login to access full details</span>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <Badge variant="primary" className="mb-3">
                        {advert.category}
                      </Badge>
                      <h4 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-1">
                        {advert.title}
                      </h4>
                      <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                        {advert.description}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                        <span className="text-xs text-gray-400">{advert.date}</span>
                        <span className="text-blue-500 text-sm font-medium flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          View
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {filteredAdverts.length === 0 && (
              <div className="py-24 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-gray-900 mb-2">No adverts found</h3>
                <p className="text-gray-500">Try adjusting your filters to find what you're looking for.</p>
              </div>
            )}
          </Container>
        </section>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Member Access Required"
          description="Please login to your ISBOA member account to view full advert details and connect with fellow members."
        />
      </main>
      <Footer />
    </>
  );
}
