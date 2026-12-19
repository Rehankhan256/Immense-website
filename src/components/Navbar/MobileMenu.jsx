
import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  X,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const MobileMenu = ({ isOpen, onClose, navLinks }) => {
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setOpenDropdown(null);
    }
  }, [isOpen]);

  const linkClass = ({ isActive }) =>
    `block rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20"
        : "text-slate-700 hover:bg-white/80 hover:text-indigo-600"
    }`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-slate-950/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="fixed right-0 top-0 z-[70] flex h-dvh w-80 max-w-[90%] flex-col overflow-hidden border-l border-white/60 bg-gradient-to-br from-[#f1eaff] via-[#edf3ff] to-white shadow-2xl"
          >

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/80 bg-white/50 p-5 backdrop-blur-xl">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500 text-white shadow-lg">
                  <GraduationCap size={25} />
                </div>

                <div>
                  <h2 className="text-sm font-extrabold text-slate-800">
                    Immense Education Hub
                  </h2>

                  <p className="text-xs font-medium text-indigo-600">
                    Learn • Grow • Succeed
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                aria-label="Close menu"
                className="rounded-xl border border-white bg-white/70 p-2.5 text-slate-700 shadow-sm transition hover:bg-indigo-100 hover:text-indigo-600"
              >
                <X size={21} />
              </button>
            </div>

            {/* Menu */}
            <div className="flex-1 overflow-y-auto px-5 py-6">

              <p className="mb-5 px-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                Main Navigation
              </p>

              <nav className="space-y-2">

                {navLinks.map((item, index) => {

                  // Normal Navigation
                  if (!item.children) {
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <NavLink
                          to={item.path}
                          end={item.path === "/"}
                          onClick={onClose}
                          className={linkClass}
                        >
                          {item.title}
                        </NavLink>
                      </motion.div>
                    );
                  }

                  // Dropdown Navigation
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="overflow-hidden rounded-xl"
                    >

                      <button
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === item.id ? null : item.id
                          )
                        }
                        aria-expanded={openDropdown === item.id}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
                          openDropdown === item.id
                            ? "bg-white/80 text-indigo-700 shadow-sm"
                            : "text-slate-700 hover:bg-white/80 hover:text-indigo-600"
                        }`}
                      >
                        {item.title}

                        <ChevronDown
                          size={19}
                          className={`transition-transform duration-300 ${
                            openDropdown === item.id
                              ? "rotate-180"
                              : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {openDropdown === item.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-3 mt-2 space-y-1 border-l-2 border-indigo-200 pl-3">

                              {item.children.map((course) => (
                                <NavLink
                                  key={course.path}
                                  to={course.path}
                                  onClick={onClose}
                                  className={linkClass}
                                >
                                  <p className="font-semibold">
                                    {course.title}
                                  </p>

                                  {course.description && (
                                    <p className="mt-1 text-xs font-normal text-slate-500">
                                      {course.description}
                                    </p>
                                  )}
                                </NavLink>
                              ))}

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}

              </nav>

              {/* Admission Information Card */}
              <div className="mt-8 rounded-2xl border border-white/80 bg-white/60 p-5 shadow-lg shadow-indigo-900/5 backdrop-blur-xl">

                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <GraduationCap size={24} />
                </div>

                <h3 className="text-lg font-extrabold text-slate-800">
                  Start Your Journey!
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Build your skills and create a brighter future with expert guidance.
                </p>

              </div>
            </div>

            {/* Footer CTA */}
            <div className="border-t border-white/80 bg-white/50 p-5 backdrop-blur-xl">

              <Link
                to="/contact"
                onClick={onClose}
                className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-3.5 font-bold text-white shadow-lg shadow-indigo-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-indigo-500/40"
              >
                Admission Open

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <p className="mt-3 text-center text-xs font-medium text-slate-500">
                © {new Date().getFullYear()} Immense Education Hub
              </p>
            </div>

          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
