"use client";

import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";
import { Container } from "../layout/Container";
import { Card, CardContent } from "../ui/Card";

export function VisionMission() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Card className="h-full p-8 md:p-10 border-gray-100 hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className="w-10 h-1 bg-red-600 rounded-full mb-8" />
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500 mb-6">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900 mb-4">
                  Our Vision
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To be the foremost network empowering Imo State business owners worldwide, driving prosperity through unity, collaboration, and shared opportunity.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Card className="h-full p-8 md:p-10 border-gray-100 hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className="w-10 h-1 bg-red-600 rounded-full mb-8" />
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500 mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To connect, support, and elevate Imo State entrepreneurs globally by providing a platform for networking, mentorship, advocacy, and access to opportunities that foster business growth and community development.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
