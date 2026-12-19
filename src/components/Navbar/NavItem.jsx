
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NavItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  const activeClass =
    "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20";

  const inactiveClass =
    "text-slate-700 hover:bg-white/80 hover:text-indigo-600";

  if (!item.children) {
    return (
      <NavLink
        to={item.path}
        end={item.path === "/"}
        className={({ isActive }) =>
          `relative inline-flex items-center rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
            isActive ? activeClass : inactiveClass
          }`
        }
      >
        {({ isActive }) => (
          <>
            {item.title}

            {!isActive && (
              <span className="absolute bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-indigo-600 transition-all duration-300 group-hover:w-1/2" />
            )}
          </>
        )}
      </NavLink>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
          isOpen ? "bg-indigo-50 text-indigo-700" : inactiveClass
        }`}
      >
        {item.title}

        <ChevronDown
          size={17}
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-white/70 bg-white/90 p-2 shadow-2xl shadow-indigo-900/10 backdrop-blur-2xl"
          >
            {item.children.map((course) => (
              <NavLink
                key={course.path}
                to={course.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-700 hover:bg-indigo-50/80 hover:text-indigo-600"
                  }`
                }
              >
                <h4 className="text-sm font-bold">
                  {course.title}
                </h4>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {course.description}
                </p>
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavItem;
