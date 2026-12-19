import cardLogo from "../../assets/campus/campus1.jpeg";
import { motion } from "framer-motion";
import { Sparkles, GraduationCap, Users } from "lucide-react";

import FacultyCard from "./FacultyCard";
import { faculty } from "./FacultyData";

const Faculty = () => {
  return (
    <section
      id="faculty"
      className="relative isolate overflow-hidden bg-slate-50 py-24"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Heading */}
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            Meet Our
            <span className="mt-2 block bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Dynamic Faculties
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            Our dedicated trainers bring years of teaching experience
            and practical knowledge to help every student develop
            strong English communication and computer skills.
          </p>

          {/* Highlight */}
          <div className="mt-6 inline-flex items-center gap-2 font-semibold text-indigo-600">
            <GraduationCap size={22} />
            Expert Guidance. Better Learning. Brighter Future.
          </div>
        </motion.div>

        {/* Faculty Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {faculty.map((teacher, index) => (
            <FacultyCard
              key={teacher.id}
              faculty={teacher}
              index={index}
            />
          ))}
        </div>

       {/* Bottom Highlight */}
<motion.div
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="glass-card mt-16 flex flex-col items-center gap-4 rounded-3xl border border-white/80 bg-white/50 p-8 text-center shadow-xl shadow-indigo-900/5 backdrop-blur-2xl sm:p-10"
>
  {/* Faculty Image */}
<div className="h-40 w-40 overflow-hidden rounded-3xl bg-indigo-100 shadow-xl ring-4 ring-white transition-all duration-500 hover:scale-110">
  <img
  src={cardLogo}
  alt="Our Campus"
  className="h-full w-full object-cover"
  loading="lazy"
/>
</div>

  <h3 className="text-5xl font-bold italic text-slate-900">
  Your Improvement Is Our Commitment
</h3>

  <p className="max-w-2xl leading-7 text-slate-600">
    Learn in a supportive environment where experienced
    trainers guide you at every step of your educational journey.
  </p>

  <a
    href="/contact"
    className="theme-button mt-3 inline-flex items-center gap-2 px-7 py-3.5 font-bold"
  >
    Connect With Us
    <Sparkles size={18} />
  </a>
</motion.div>


      </div>
    </section>
  );
};

export default Faculty;
