
import { motion } from "framer-motion";

const CourseCard = ({ course, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group h-full w-full overflow-hidden rounded-3xl bg-white shadow-xl shadow-indigo-950/10"
    >
      {/* COURSE IMAGE */}
      <div className="relative h-[430px] w-full overflow-hidden bg-slate-100">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain sm:object-cover object-center transition-transform duration-500 sm:group-hover:scale-105"
        />
      </div>

      {/* COURSE LABEL */}
      <div className="px-4 py-6 text-center">
        <h3 className="mt-3 text-xl font-black text-slate-900">
          {course.title}
        </h3>
      </div>
    </motion.div>
  );
};

export default CourseCard;
