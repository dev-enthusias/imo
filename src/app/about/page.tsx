import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { LeadershipGrid } from "@/components/sections/LeadershipGrid";
import { CommitteesAccordion } from "@/components/sections/CommitteesAccordion";
import { Quote } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero Banner */}
        <section className="bg-blue-50 py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <pattern id="about-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M20 0L40 20L20 40L0 20Z" fill="#3B82F6" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#about-pattern)" />
            </svg>
          </div>
          
          <Container className="relative z-10">
            <nav className="flex mb-6 text-sm font-medium text-gray-400">
              <span className="hover:text-blue-500 cursor-pointer">Home</span>
              <span className="mx-2">{">"}</span>
              <span className="text-gray-700">About</span>
            </nav>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
              About ISBOA
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
              Building bridges, fostering growth, and connecting Imo State business minds across the globe.
            </p>
          </Container>
        </section>

        <TimelineSection />

        {/* Vision Statement */}
        <section className="py-24 bg-blue-50 relative overflow-hidden">
          <Quote className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 text-blue-200 opacity-20 pointer-events-none" />
          <Container className="relative z-10 text-center max-w-4xl">
            <blockquote className="text-2xl md:text-4xl font-serif font-semibold italic text-blue-700 leading-relaxed mb-8">
              "To be the foremost network empowering Imo State business owners worldwide, driving prosperity through unity, collaboration, and shared opportunity."
            </blockquote>
            <cite className="text-blue-400 font-sans font-medium not-italic">
              — ISBOA Vision
            </cite>
          </Container>
        </section>

        {/* Mission Statement */}
        <section className="py-24 bg-white border-y border-gray-50">
          <Container className="max-w-4xl border-l-4 border-blue-500 pl-8 md:pl-12">
            <blockquote className="text-2xl md:text-4xl font-serif font-semibold italic text-gray-900 leading-relaxed mb-8">
              "To connect, support, and elevate Imo State entrepreneurs globally by providing a platform for networking, mentorship, advocacy, and access to opportunities that foster business growth and community development."
            </blockquote>
            <cite className="text-gray-400 font-sans font-medium not-italic">
              — ISBOA Mission
            </cite>
          </Container>
        </section>

        <LeadershipGrid />
        <CommitteesAccordion />
      </main>
      <Footer />
    </>
  );
}
