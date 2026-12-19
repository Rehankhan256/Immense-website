
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Sparkles,
  GraduationCap,
} from "lucide-react";

const FacultyCard = ({ faculty, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
      }}
      whileHover={{ y: -10 }}
      className="glass-card group relative flex h-full flex-col overflow-hidden"
    >
      {/* Image Section */}
      <div className="relative overflow-hidden p-3 pb-0">
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={faculty.image}
            alt={faculty.name}
            loading="lazy"
            className="h-80 w-full object-cover object-center transition duration-700 group-hover:scale-110"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/40 via-transparent to-transparent opacity-70" />

          {/* Experience Badge */}
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/85 px-4 py-2 text-sm font-bold text-indigo-700 shadow-lg backdrop-blur-xl">
            <Award size={16} />
            {faculty.experience}
          </div>

          {/* Bottom Image Label */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
            <Sparkles size={17} className="text-yellow-300" />
            <span className="text-sm font-semibold drop-shadow-md">
              Expert Faculty
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">

        {/* Name */}
        <h3 className="text-2xl font-extrabold theme-heading transition-colors group-hover:text-indigo-600">
          {faculty.name}
        </h3>

        {/* Role */}
        <p className="mt-2 font-semibold text-indigo-600">
          {faculty.role}
        </p>

        {/* Decorative Line */}
        <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-300 group-hover:w-24" />

        {/* Details */}
        <div className="mt-6 space-y-4">

          {/* Specialization */}
          <div className="flex items-start gap-3 rounded-xl border border-white/60 bg-white/40 p-3 backdrop-blur-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <GraduationCap size={20} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Specialization
              </p>

              <p className="mt-1 font-medium theme-heading">
                {faculty.specialization}
              </p>
            </div>
          </div>

          {/* Experience */}
          <div className="flex items-start gap-3 rounded-xl border border-white/60 bg-white/40 p-3 backdrop-blur-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Briefcase size={20} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Teaching Experience
              </p>

              <p className="mt-1 font-medium theme-heading">
                {faculty.experience} Experience
              </p>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

export default FacultyCard;
