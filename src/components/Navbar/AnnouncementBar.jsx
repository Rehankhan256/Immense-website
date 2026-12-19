
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";

const announcements = [
  "Admissions Open! Join Immense Education Hub Today.",
  "New Batches Starting Soon – Enroll Now!",
  "Training – Placement – Counselling Career.",
  "Your Improvement Is Our Commitment!",
];

const AnnouncementBar = () => {
  return (
    <div className="fixed inset-x-0 top-0 z-[100] w-full overflow-hidden border-b border-indigo-800 bg-gradient-to-r from-indigo-950 via-indigo-800 to-blue-900 shadow-lg">

      <div className="flex h-12 w-full items-center">

        {/* LEFT LABEL */}
        <div className="relative z-10 flex h-full shrink-0 items-center gap-2 border-r border-indigo-500 bg-indigo-950/50 px-4 sm:px-6">

          <Megaphone
            size={18}
            className="text-amber-300"
          />

          <span className="whitespace-nowrap text-xs font-extrabold tracking-wider text-amber-300 sm:text-sm">
            Latest Update
          </span>

        </div>

        {/* SLIDING ANNOUNCEMENTS */}
        <div className="flex min-w-0 flex-1 overflow-hidden">

          <motion.div
            className="flex shrink-0 items-center"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 25,
              ease: "linear",
              repeat: Infinity,
            }}
          >

            {[...announcements, ...announcements].map((text, index) => (
              <div
                key={index}
                className="flex shrink-0 items-center gap-3 px-8"
              >

                <span className="h-2 w-2 shrink-0 rounded-full bg-amber-300" />

                <span className="whitespace-nowrap text-xs font-semibold text-white sm:text-sm">
                  {text}
                </span>

                <span className="mx-3 text-amber-300">
                  ✦
                </span>

              </div>
            ))}

          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
