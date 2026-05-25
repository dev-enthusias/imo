"use client";

import { motion } from "framer-motion";
import { Badge } from "../ui/Badge";

const announcements = [
  "ISBOA Annual Summit 2026 — Registration Now Open",
  "New Partnership with Imo State Chamber of Commerce",
  "Member Spotlight: Celebrating Our Top Entrepreneurs",
];

export function AnnouncementsTicker() {
  return (
    <div className="bg-blue-50 border-y border-blue-100 py-4 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-4">
        <Badge variant="accent" className="shrink-0 px-3 py-1 text-[10px] tracking-wider uppercase">
          Latest
        </Badge>
        <div className="flex-1 overflow-hidden relative h-6">
          <motion.div
            animate={{
              x: [0, -1000],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-12 whitespace-nowrap absolute"
          >
            {[...announcements, ...announcements].map((text, i) => (
              <span key={i} className="text-blue-700 font-medium text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                {text}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
