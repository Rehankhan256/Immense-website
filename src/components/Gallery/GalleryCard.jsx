
import { motion } from "framer-motion";
import { ImageIcon, Sparkles, ArrowUpRight } from "lucide-react";

const GalleryCard = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.12,
      }}
      whileHover={{ y: -8 }}
      className="group relative isolate overflow-hidden rounded-3xl border border-white/70 bg-white/40 p-2 shadow-lg shadow-indigo-900/5 backdrop-blur-xl transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-900/15"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-2xl">

        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-72 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-80"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/85 via-indigo-950/10 to-transparent opacity-70 transition duration-500 group-hover:opacity-100" />

        {/* Top Badge */}
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/40 bg-white/80 px-3 py-2 text-xs font-bold text-indigo-700 shadow-lg backdrop-blur-xl">
          <Sparkles size={14} />
          Institute Moments
        </div>

        {/* Floating Icon */}
        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/50 bg-white/70 text-indigo-600 shadow-lg backdrop-blur-xl transition duration-500 group-hover:rotate-12 group-hover:scale-110">
          <ImageIcon size={19} />
        </div>

        {/* Bottom Glass Content */}
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-100 transition-all duration-500 sm:translate-y-5 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <div className="rounded-2xl border border-white/30 bg-white/20 p-4 shadow-xl backdrop-blur-xl">

            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3 text-white">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20">
                  <ImageIcon size={20} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="text-xs font-medium text-white/75">
                    Immense Education Hub
                  </p>
                </div>
              </div>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-indigo-600 transition duration-300 group-hover:rotate-45">
                <ArrowUpRight size={19} />
              </div>
            </div>

          </div>
        </div>

        {/* Mobile / Default Caption */}
        <div className="absolute bottom-5 left-5 right-5 sm:hidden">
          <h3 className="font-bold text-white drop-shadow-lg">
            {item.title}
          </h3>
        </div>

      </div>
    </motion.div>
  );
};

export default GalleryCard;
