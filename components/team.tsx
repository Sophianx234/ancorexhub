'use client'

import FadeIn from "@/lib/fade-in";
import PerspectiveIn from "@/lib/perspective-in";
import { ChevronLeft, ChevronRight, Linkedin, Mail, Twitter } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const teamMembers = [
  {
    name: "Sophian A. Rahman",
    role: "Lead Software Engineer",
    img: "/prof-3.jpg",
  },
  {
    name: "Abdallah M. Muntaqah",
    role: "Lead Business Strategist",
    img: "/prof-1.jpg",
  },
  {
    name: "Yaqeen Wunzalgu",
    role: "Lead Product Designer",
    img: "/prof-2.jpg",
  },
];

const AUTOPLAY_DURATION = 4500; // 4.5 seconds per card

const getMod = (n: number, m: number) => ((n % m) + m) % m;

const Team = () => {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const visibleRange = [-3, -2, -1, 0, 1, 2, 3];

  // Calculate current active team member (0 to teamMembers.length - 1)
  const currentMod = getMod(activeIndex, teamMembers.length);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => prev - 1);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => prev + 1);
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    if (e.touches.length === 1) {
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    }
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      setIsPaused(false);
      if (!touchStartRef.current || e.changedTouches.length === 0) return;

      const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
      const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
      touchStartRef.current = null;

      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    },
    [handleNext, handlePrev]
  );

  const handleTouchCancel = useCallback(() => {
    touchStartRef.current = null;
    setIsPaused(false);
  }, []);

  // Helper for clicking indicators to find shortest infinite path
  const handleDotClick = (targetIdx: number) => {
    let diff = targetIdx - currentMod;
    if (diff > teamMembers.length / 2) diff -= teamMembers.length;
    if (diff < -teamMembers.length / 2) diff += teamMembers.length;
    setActiveIndex(activeIndex + diff);
  };

  // Autoplay effect that pauses on user touch / hover
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, AUTOPLAY_DURATION);

    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  return (
    <section id="team" className="py-24 bg-[#FFF8F0] dark:bg-[#001514] min-h-screen flex flex-col items-center justify-center overflow-hidden transition-colors duration-300">
      
      {/* Header Section - Standard Fade Up */}
      <div className="text-center mb-16 relative z-20 px-6">
        <FadeIn direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-[#f0ede5] mb-4">
            Meet the{" "}
            <span className="text-primary dark:text-[#74b4d9]">Creators</span>
          </h2>
          <p className="text-slate-500 dark:text-[#9ca3af]">
            The minds shaping the future of digital.
          </p>
        </FadeIn>
      </div>

      {/* INFINITE VIRTUAL SLIDER - Wrapped in 3D Perspective Reveal */}
      <PerspectiveIn delay={0.2} fullWidth className="flex justify-center relative w-full">
        <div 
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchCancel}
          className="relative w-full max-w-[1200px] h-[540px] sm:h-[600px] flex justify-center items-center touch-pan-y"
        >
          {/* Mobile Screen Navigation Arrows (Flanking Centered Card) */}
          <div className="md:hidden absolute inset-x-2 sm:inset-x-6 top-1/2 -translate-y-1/2 flex justify-between items-center z-[60] pointer-events-none">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous team member"
              className="pointer-events-auto touch-manipulation w-11 h-11 rounded-full bg-white/90 dark:bg-black/75 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-slate-800 dark:text-white flex items-center justify-center shadow-xl active:scale-90 transition-[transform,background-color] duration-150 hover:bg-white dark:hover:bg-black"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next team member"
              className="pointer-events-auto touch-manipulation w-11 h-11 rounded-full bg-white/90 dark:bg-black/75 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-slate-800 dark:text-white flex items-center justify-center shadow-xl active:scale-90 transition-[transform,background-color] duration-150 hover:bg-white dark:hover:bg-black"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Desktop Navigation Arrows */}
          <button
            onClick={handlePrev}
            aria-label="Previous team member"
            className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/80 dark:bg-[#002524]/80 backdrop-blur-md border border-slate-200/60 dark:border-white/10 text-slate-700 dark:text-[#f0ede5] items-center justify-center shadow-lg hover:bg-primary hover:text-white dark:hover:bg-[#74b4d9] dark:hover:text-[#001514] active:scale-95 transition-all duration-200"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next team member"
            className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/80 dark:bg-[#002524]/80 backdrop-blur-md border border-slate-200/60 dark:border-white/10 text-slate-700 dark:text-[#f0ede5] items-center justify-center shadow-lg hover:bg-primary hover:text-white dark:hover:bg-[#74b4d9] dark:hover:text-[#001514] active:scale-95 transition-all duration-200"
          >
            <ChevronRight size={24} />
          </button>

          {/* Virtual Cards */}
          {visibleRange.map((offset) => {
            const trueIndex = activeIndex + offset;
            const memberIndex = getMod(trueIndex, teamMembers.length);
            const member = teamMembers[memberIndex];
            const isActive = offset === 0;
            const translateX = offset * 320;
            const scale = isActive ? 1 : 0.85;
            const opacity = isActive ? 1 : 1;
            const blur = isActive ? 0 : 2;
            const zIndex = 50 - Math.abs(offset);
            const isVisible = Math.abs(offset) < 3;

            return (
              <div
                key={trueIndex}
                onClick={() => setActiveIndex(trueIndex)}
                className={`absolute top-1/2 left-1/2 cursor-pointer transition-all duration-700 cubic-bezier(0.25, 0.46, 0.45, 0.94)
                  ${isActive ? "cursor-default" : "hover:opacity-80"}
                `}
                style={{
                  transform: `translate(calc(-50% + ${translateX}px), -50%) scale(${scale})`,
                  zIndex: zIndex,
                  opacity: isVisible ? opacity : 0,
                  filter: `blur(${blur}px) grayscale(${isActive ? 0 : 0}%)`,
                  pointerEvents: isVisible ? "auto" : "none",
                }}
              >
                {/* Phone Frame Container */}
                <div className="w-[260px] sm:w-[280px] h-[510px] sm:h-[550px] bg-black rounded-[50px] sm:rounded-[55px] border-[7px] sm:border-[8px] border-black shadow-2xl overflow-hidden relative ring-4 ring-black/10 dark:ring-[#262626] select-none dark:shadow-none transition-all">
                  {/* Dynamic Island / Notch */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-black rounded-full z-30 flex items-center justify-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#1a1a1a]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0f0f0f]" />
                  </div>

                  {/* Side Buttons */}
                  <div className="absolute top-24 -left-[10px] w-[3px] h-8 bg-gray-800 rounded-l-md" />
                  <div className="absolute top-36 -left-[10px] w-[3px] h-14 bg-gray-800 rounded-l-md" />
                  <div className="absolute top-40 -right-[10px] w-[3px] h-20 bg-gray-800 rounded-r-md" />

                  {/* Screen Content */}
                  <div className="w-full h-full bg-white relative">
                    <Image
                      fill
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                    {/* Overlay Gradient */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-80"}`}
                    />

                    {/* Text & Socials */}
                    <div
                      className={`absolute bottom-0 left-0 right-0 p-6 text-center text-white transition-all duration-500 transform ${isActive ? "translate-y-0" : "translate-y-4"}`}
                    >
                      <h3 className="text-[1.4rem] leading-6 font-bold mb-1">{member.name}</h3>
                      <p className="text-white/70 text-sm font-medium uppercase tracking-widest mb-6">
                        {member.role}
                      </p>

                      {/* Social Icons */}
                      <div
                        className={`flex justify-center gap-3 transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-0"}`}
                      >
                        <button className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white hover:text-black transition-colors" aria-label={`LinkedIn ${member.name}`}>
                          <Linkedin size={16} />
                        </button>
                        <button className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white hover:text-black transition-colors" aria-label={`Twitter ${member.name}`}>
                          <Twitter size={16} />
                        </button>
                        <button className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white hover:text-black transition-colors" aria-label={`Email ${member.name}`}>
                          <Mail size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Locked State Overlay */}
                    {!isActive && (
                      <div className="absolute inset-0 flex items-center justify-center z-40">
                        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </PerspectiveIn>

      {/* STYLISH INDICATORS with Duration Progress Bar */}
      <FadeIn delay={0.4} direction="up">
        <div className="mt-12 flex flex-col items-center gap-4 relative z-20">
          <div className="flex items-center gap-3">
            {teamMembers.map((_, dotIdx) => {
              const isActive = currentMod === dotIdx;
              return (
                <button
                  key={dotIdx}
                  onClick={() => handleDotClick(dotIdx)}
                  aria-label={`Go to team member ${dotIdx + 1}`}
                  className={`relative h-2.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-12 sm:w-14 bg-slate-200 dark:bg-[#004643]"
                      : "w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-[#004643] dark:hover:bg-[#006863]"
                  }`}
                >
                  {isActive && !isPaused && (
                    <motion.div
                      key={`progress-${activeIndex}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: AUTOPLAY_DURATION / 1000, ease: "linear" }}
                      className="h-full bg-primary shadow-[0_0_10px_rgba(37,99,235,0.4)] dark:bg-[#74b4d9] dark:shadow-[0_0_10px_rgba(116,180,217,0.4)] rounded-full"
                    />
                  )}
                  {isActive && isPaused && (
                    <div className="w-full h-full bg-primary dark:bg-[#74b4d9] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};

export default Team;