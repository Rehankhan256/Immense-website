import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Play,
  Star,
  Sparkles,
  Megaphone,
  ChevronLeft,
  ChevronRight,
  Phone,
  VolumeX,
  Volume2,
} from "lucide-react";

import heroImage from "../../assets/hero5.jpeg";

import slide1 from "../../assets/image1.png";
import slide2 from "../../assets/classroom6.jpeg";
import classroomVideo1 from "../../assets/vedio1.mp4";
import slide3 from "../../assets/classroom2.jpg";
import slide4 from "../../assets/classroom3.jpg";
import classroomVideo2 from "../../assets/vedio2.mp4";
import slide5 from "../../assets/classroom4.jpg";
import slide6 from "../../assets/classroom6.jpeg";
import classroomVideo3 from "../../assets/vedio3.mp4";
import slide7 from "../../assets/image7.jpg";
import slide8 from "../../assets/image8.jpg";
import classroomVideo5 from "../../assets/vedio5.mp4";


import { badges, stats } from "./HeroData";



// ============================================
// HERO SLIDES
// ============================================

const heroSlides = [
  {
    image: slide1,
    title: "Learn with Confidence",
    description: "Build knowledge and develop new skills.",
  },
  {
    image: slide2,
    title: "Explore New Skills",
    description: "Learn and grow with practical education.",
  },
  {
    image: slide3,
    title: "Practical Learning",
    description: "Gain skills through engaging learning experiences.",
  },
  {
    image: slide4,
    title: "Quality Education",
    description: "Get the best learning experience.",
  },
  {
    image: slide5,
    title: "Shape Your Future",
    description: "Take the next step towards success.",
  },
  {
    image: slide6,
    title: "Smart Learning",
    description: "Improve your knowledge and skills.",
  },
  {
    image: slide7,
    title: "Grow Your Skills",
    description: "Discover new opportunities with us.",
  },
  {
    image: slide8,
    title: "Achieve Your Goals",
    description: "Build a brighter future with education.",
  },
];

// ============================================
// IMAGE + VIDEO SLIDER
// ============================================


const ImageSlider = () => {
  const [activeSlide, setActiveSlide] = useState(0);
useEffect(() => {
  console.log("Total Slides:", heroSlides.length);
  console.log("Current Slide:", activeSlide + 1);
}, [activeSlide]);
  const currentSlide = heroSlides[activeSlide];

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => {
        return (prev + 1) % heroSlides.length;
      });
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="mx-auto w-full max-w-5xl py-12"
    >
      <div className="mb-5 flex items-center justify-between px-2">
        <h3 className="text-xl font-extrabold text-slate-800 sm:text-2xl">
          Our Memorable Moments
        </h3>

        <span className="rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold text-indigo-700">
          {activeSlide + 1} / {heroSlides.length}
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="h-[250px] w-full rounded-2xl object-cover sm:h-[400px] md:h-[450px]"
            />
          </motion.div>
        </AnimatePresence>

        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-indigo-700 shadow-lg"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-indigo-700 shadow-lg"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="mt-5 text-center">
        <h4 className="text-xl font-bold text-slate-800">
          {currentSlide.title}
        </h4>

        <p className="mt-2 text-slate-600">
          {currentSlide.description}
        </p>
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            className={`h-2.5 rounded-full transition-all ${
              activeSlide === index
                ? "w-9 bg-indigo-600"
                : "w-2.5 bg-indigo-300"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
};

const videos = [
  {
    src: classroomVideo1,
    title: "Classroom Learning",
  },
  {
    src: classroomVideo2,
    title: "Practical Learning",
  },
  {
    src: classroomVideo3,
    title: "Student Activities",
  },
  {
    src: classroomVideo5,
    title: "Conduct Seminars",
  },
];

const VideoSection = () => {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16">

      <div className="mb-10 text-center">
        <h2 className="text-3xl font-extrabold text-slate-800 sm:text-4xl">
          Our Classroom Videos
        </h2>

        <p className="mt-3 text-slate-600">
          Experience our learning environment and activities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">

        {videos.map((video, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl border border-indigo-100 bg-white p-3 shadow-xl"
          >
            <video
              src={video.src}
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full rounded-xl bg-black object-contain"
            />

            <h3 className="mt-4 text-center text-lg font-bold text-slate-800">
              {video.title}
            </h3>
          </motion.div>
        ))}

      </div>
    </section>
  );
};


      
  


// ============================================
// MAIN HERO
// ============================================

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50"
    >
      

      {/* WIDE IMAGE SLIDER - BELOW ANNOUNCEMENT */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <ImageSlider />
      </div>
              <VideoSection />
      {/* MAIN HERO CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-between gap-14 px-6 py-16 lg:flex-row lg:px-8">

        {/* LEFT CONTENT */}
        <div className="z-10 max-w-2xl">

          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-5 py-2.5 shadow-lg shadow-indigo-900/5 backdrop-blur-xl"
          >
            <Star size={17} className="fill-amber-400 text-amber-400" />

            <span className="text-sm font-semibold text-slate-700">
              Trusted by 25,000+ Students
            </span>

            <Sparkles size={15} className="text-indigo-500" />
          </motion.div>
            

{/* Elegant Personality Banner */}
<motion.div
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.3 }}
  className="mb-8 w-full rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-purple-50 px-4 py-4 shadow-sm"
>
  <div className="flex items-center justify-center gap-3">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-indigo-300" />

    <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[2px] text-indigo-500 sm:text-xs">
      ✦ Grow • Learn • Achieve ✦
    </span>

    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-purple-300" />
  </div>

  <p className="mt-2 whitespace-nowrap text-center font-serif text-[clamp(13px,2.4vw,30px)] italic tracking-wide text-indigo-950">
    You Can Develop Your Whole 
  </p>

   <p className="mt-2 whitespace-nowrap text-center font-serif text-[clamp(13px,2.4vw,30px)] italic tracking-wide text-indigo-950">
    Personality From Single Platform.
  </p>
</motion.div>
          
{/* Main Heading */}
<motion.h1
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2, duration: 0.7 }}
  className="text-4xl font-black leading-[1.3] tracking-tight text-slate-900 md:text-5xl lg:text-6xl"
>
  अब नई तकनीक से सीखें
  <span className="text-indigo-600"> सही अंग्रेज़ी बोलना </span>
  और करें
  <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
    {" "}कंप्यूटर कोर्स
  </span>
  और पाए बेहतर
  <span className="text-purple-600"> जॉब भी।</span>
</motion.h1>


          {/* Badges */}
          <div className="mt-8 flex flex-wrap gap-3">
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/80 bg-white/55 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm backdrop-blur-lg transition hover:-translate-y-1 hover:bg-white"
              >
                {badge}
              </span>
            ))}
          </div>

{/* Buttons */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.5 }}
  className="mt-10 flex flex-wrap gap-4"
>
  {/* Enroll Now */}
  <Link
    to="/contact"
    className="group inline-flex cursor-pointer items-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-indigo-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-indigo-500/40"
  >
    Enroll Now
    <ArrowRight
      size={19}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  </Link>

  {/* Explore Courses */}
  <Link
    to="/courses"
    className="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-white/80 bg-white/60 px-7 py-4 font-bold text-slate-700 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-indigo-600"
  >
    <Play size={18} className="fill-indigo-600 text-indigo-600" />
    Explore Courses
  </Link>

  {/* Call Now */}
  <a
    href="tel:+919009990972"
    className="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-green-500 bg-green-500 px-7 py-4 font-bold text-white shadow-lg shadow-green-500/25 transition duration-300 hover:-translate-y-1 hover:bg-green-600"
  >
    <Phone size={18} />
    Call Now
  </a>
</motion.div>


          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-5">
            {stats.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.15 }}
                className="rounded-2xl border border-white/80 bg-white/55 p-4 text-center shadow-lg shadow-indigo-900/5 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-white/80 sm:p-5"
              >
<h2 className="text-2xl font-extrabold text-indigo-600 sm:text-3xl">
  {item.number}
</h2>

                <p className="mt-2 text-xs font-medium text-slate-600 sm:text-sm">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ORIGINAL MAIN IMAGE - UNCHANGED */}
        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative w-full max-w-xl lg:w-[48%]"
        >
          <div className="absolute inset-5 rounded-[3rem] bg-gradient-to-br from-blue-300/40 to-cyan-300/40 blur-3xl" />

          <div className="relative rounded-[2rem] border border-white/80 bg-white/40 p-3 shadow-2xl shadow-blue-900/10 backdrop-blur-xl md:p-5">
            <img
              src={heroImage}
              alt="Students learning at Immense Education Hub"
              className="h-[350px] w-full rounded-[1.5rem] object-cover object-top shadow-lg sm:h-[420px] md:h-[480px]"
            />

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 -left-4 rounded-2xl border border-white/80 bg-white/80 p-4 shadow-xl backdrop-blur-2xl sm:-left-10 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-xl text-white">
                  🎓
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Learn With Confidence
                  </h3>

                  <p className="text-xs text-slate-500">
                    Build your brighter future
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Top Badge */}
            <div className="absolute -right-3 top-8 rounded-2xl border border-white/80 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-7">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-amber-500" />

                <span className="text-sm font-bold text-slate-700">
                  Smart Learning
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
