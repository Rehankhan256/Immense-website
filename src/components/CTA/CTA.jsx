
import { motion } from "framer-motion";
import {
  ArrowRight,
  Phone,
  Sparkles,
  GraduationCap,
  MessageCircle,
} from "lucide-react";

const CTA = () => {
  return (
    <section className="bg-slate-50 relative isolate overflow-hidden py-24">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-purple-300/30 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-300/40 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-gradient-to-br from-indigo-600 via-blue-600 to-purple-600 p-8 text-white shadow-2xl shadow-indigo-900/20 sm:p-12 lg:rounded-[2.5rem] lg:p-16"
        >

          {/* Decorative Circles */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10 bg-white/5 backdrop-blur-3xl" />

          <div className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-purple-300/20 blur-3xl" />

          <div className="pointer-events-none absolute right-1/4 top-0 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-12 lg:flex-row">

            {/* LEFT CONTENT */}
            <div className="max-w-2xl">

              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 py-2.5 text-sm font-semibold text-white shadow-lg backdrop-blur-xl">
                <Sparkles size={17} className="text-yellow-300" />
                Admissions Open
              </span>

              <h2 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                Ready to Build
                <span className="mt-2 block text-blue-100">
                  Your Future?
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-blue-50 md:text-lg">
                Join our English Speaking and Computer Courses to develop
                practical skills, improve your confidence, and prepare for
                academic and career success.
              </p>

              {/* Highlights */}
              <div className="mt-8 flex flex-wrap gap-3">

                <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-lg">
                  <GraduationCap size={20} className="text-yellow-300" />
                  <span className="text-sm font-semibold">
                    Expert Guidance
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-lg">
                  <Sparkles size={18} className="text-yellow-300" />
                  <span className="text-sm font-semibold">
                    Practical Learning
                  </span>
                </div>

              </div>
            </div>

            {/* RIGHT BUTTONS */}
            <div className="flex w-full flex-col gap-4 sm:w-auto">

              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-indigo-700 shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-2xl"
              >
                Enroll Now

                <ArrowRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="tel:+919009990972"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/40 bg-white/10 px-8 py-4 font-bold text-white shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                <Phone size={20} />
                Call Now
              </a>

              <a
                href="https://wa.me/919009990972"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                <MessageCircle size={20} />
                WhatsApp Us
              </a>

            </div>
          </div>

          {/* Bottom Decoration */}
          <div className="relative z-10 mt-12 border-t border-white/20 pt-7 text-center">
            <p className="text-sm font-medium tracking-wide text-blue-100">
              IMMENSE EDUCATION HUB — Learn • Grow • Succeed
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
