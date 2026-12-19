import { motion } from "framer-motion";
import { Sparkles, GraduationCap, ArrowUpRight } from "lucide-react";

import CourseCard from "./CourseCard";
import { courses } from "./CourseData";

const Courses = () => {
  return (
    <section
      id="courses"
      className="relative isolate overflow-hidden bg-slate-50 py-24"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-indigo-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-blue-200/30 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-lg shadow-indigo-900/5 backdrop-blur-xl">
            <Sparkles size={17} />
            Our Popular Courses
          </span>

          <h2 className="mt-7 text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            Learn Skills That Build
            <span className="mt-2 block bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Your Future
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            Whether you're looking to improve your English communication
            or gain practical computer skills, our courses are designed
            to prepare you for academics, jobs, and everyday success.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/50 px-5 py-2 text-sm font-bold text-indigo-600 backdrop-blur-lg">
            <GraduationCap size={20} />
            Learn Today. Lead Tomorrow.
          </div>
        </motion.div>

        {/* COURSE CARDS */}
<div className="mt-16 grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
  {courses.map((course, index) => (
    <CourseCard
      key={course.id}
      course={course}
      index={index}
    />
  ))}
</div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-24 overflow-hidden rounded-[2rem] border border-white/40 bg-gradient-to-br from-indigo-700 via-blue-700 to-indigo-900 px-6 py-12 text-white shadow-2xl shadow-indigo-900/15 sm:px-12"
        >
          {/* Background Effects */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-blue-400/30 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-purple-400/30 blur-[90px]" />

          <div className="relative flex flex-col items-center justify-between gap-8 text-center sm:flex-row sm:text-left">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                Start Your Success Story
              </span>

              <h3 className="mt-3 text-2xl font-black md:text-3xl">
                Ready to Start Your Learning Journey?
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100 md:text-base">
                Choose your course and take the first step towards
                confidence, knowledge, and a brighter future.
              </p>
            </div>

            <a
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-8 py-4 font-extrabold text-indigo-700 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-2xl"
            >
              Join Now
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Courses;
