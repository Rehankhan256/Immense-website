
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Sparkles,
  Camera,
  Images,
  ArrowLeft,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

import { gallery } from "./GalleryData";

const Gallery = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Open event
  const openEvent = (item) => {
    setSelectedEvent(item);
    setSelectedPhoto(null);
  };

  // Back to main gallery
  const backToGallery = () => {
    setSelectedPhoto(null);
    setSelectedEvent(null);
  };

  // Open fullscreen image
  const openPhoto = (index) => {
    setSelectedPhoto(index);
  };

  // Next image
  const nextPhoto = () => {
    setSelectedPhoto((prev) =>
      (prev + 1) % selectedEvent.images.length
    );
  };

  // Previous image
  const prevPhoto = () => {
    setSelectedPhoto((prev) =>
      (prev - 1 + selectedEvent.images.length) %
      selectedEvent.images.length
    );
  };

  // Keyboard navigation and close
  useEffect(() => {
    if (selectedPhoto === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedPhoto(null);
      }

      if (e.key === "ArrowRight") {
        nextPhoto();
      }

      if (e.key === "ArrowLeft") {
        prevPhoto();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto, selectedEvent]);

  // Lock background scroll during fullscreen preview
  useEffect(() => {
    document.body.style.overflow =
      selectedPhoto !== null ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedPhoto]);

  return (
    <section
      id="gallery"
      className="relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-24"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-indigo-200/30 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-blue-200/30 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* MAIN GALLERY VIEW */}
        <AnimatePresence mode="wait">

          {!selectedEvent ? (
            <motion.div
              key="main-gallery"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.4 }}
            >

              {/* SECTION HEADER */}
              <div className="mx-auto max-w-3xl text-center">

                <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-lg shadow-indigo-900/5 backdrop-blur-xl">
                  <Camera size={17} />
                  Our Gallery
                  <Sparkles size={15} />
                </span>

                <h2 className="mt-7 text-4xl font-black tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                  Explore Our Campus &
                  <span className="mt-2 block bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Student Activities
                  </span>
                </h2>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                  Explore our classroom activities, computer labs,
                  seminars, celebrations and unforgettable
                  moments of our students.
                </p>

                <div className="mt-6 inline-flex items-center gap-2 font-bold text-indigo-600">
                  <Images size={21} />
                  Learning Moments. Lasting Memories.
                </div>

              </div>

              {/* GALLERY COUNT */}
              <div className="mt-16 mb-7 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">
                    Explore Events
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Select an event to explore its photos.
                  </p>
                </div>

                <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-bold text-indigo-700">
                  {gallery.length} Categories
                </span>
              </div>

              {/* EVENT CARDS */}
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

                {gallery.map((item, index) => (
                  <motion.button
                    type="button"
                    key={item.id}
                    onClick={() => openEvent(item)}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: (index % 3) * 0.1,
                    }}
                    whileHover={{ y: -8 }}
                    className="group relative w-full overflow-hidden rounded-3xl border border-white/80 bg-white p-2 text-left shadow-xl shadow-indigo-950/5 transition-shadow duration-500 hover:shadow-2xl hover:shadow-indigo-900/15"
                  >

                    {/* COVER IMAGE */}
                    <div className="relative h-[260px] overflow-hidden rounded-2xl sm:h-[290px]">

                      <img
                        src={item.cover}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />

                      {/* CATEGORY */}
                      <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/20 px-4 py-2 text-xs font-bold text-white backdrop-blur-xl">
                        {item.category}
                      </span>

                      {/* PHOTO COUNT */}
                      <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-3 py-2 text-xs font-bold text-white backdrop-blur-xl">
                        <Images size={14} />
                        {item.images.length} Photos
                      </span>

                      {/* BOTTOM CONTENT */}
                      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3">

  <h3 className="text-xl font-black text-white sm:text-2xl">
    {item.title}
  </h3>

  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-indigo-700 transition duration-300 group-hover:rotate-45 group-hover:scale-110">
    <ArrowUpRight size={20} />
  </span>

</div>
                    </div>

                  </motion.button>
                ))}

              </div>

              {/* BOTTOM CTA */}
              <div className="mt-20 rounded-3xl border border-white/80 bg-white/60 p-8 text-center shadow-xl shadow-indigo-900/5 backdrop-blur-xl sm:p-12">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-lg">
                  <Camera size={30} />
                </div>

                <h3 className="mt-5 text-2xl font-black text-slate-900">
                  Every Picture Tells a Story
                </h3>

                <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
                  Discover the beautiful learning environment,
                  student activities and special moments of
                  Immense Education Hub.
                </p>

              </div>

            </motion.div>

          ) : (

            /* EVENT DETAIL VIEW */
            <motion.div
              key="event-gallery"
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -35 }}
              transition={{ duration: 0.4 }}
            >

              {/* BACK BUTTON */}
              <button
                type="button"
                onClick={backToGallery}
                className="mb-9 inline-flex items-center gap-3 rounded-xl border border-indigo-100 bg-white px-5 py-3 font-bold text-indigo-700 shadow-md transition hover:-translate-x-1 hover:bg-indigo-50"
              >
                <ArrowLeft size={19} />
                Back to Gallery
              </button>

              {/* EVENT HEADER */}
              <div className="mb-10">

                <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                  <Sparkles size={15} />
                  {selectedEvent.category}
                </span>

                <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                  <div>
                    <h2 className="text-3xl font-black text-slate-900 sm:text-4xl md:text-5xl">
                      {selectedEvent.title}
                    </h2>

                    <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
                      {selectedEvent.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 rounded-2xl border border-indigo-100 bg-white px-5 py-3 shadow-md">
                    <Images className="text-indigo-600" size={21} />
                    <span className="font-extrabold text-slate-800">
                      {selectedEvent.images.length} Photos
                    </span>
                  </div>

                </div>
              </div>

              {/* PHOTO GRID */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">

                {selectedEvent.images.map((image, index) => (
                  <motion.button
                    type="button"
                    key={`${selectedEvent.id}-${index}`}
                    onClick={() => openPhoto(index)}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index * 0.06, 0.4),
                    }}
                    className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 shadow-lg"
                    aria-label={`View photo ${index + 1}`}
                  >

                    <img
                      src={image}
                      alt={`${selectedEvent.title} ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 transition duration-300 group-hover:bg-slate-950/30">
                      <span className="flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-white text-indigo-700 opacity-0 shadow-xl transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                        <Maximize2 size={21} />
                      </span>
                    </div>

                    <span className="absolute bottom-3 left-3 rounded-full bg-slate-950/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                      Photo {index + 1}
                    </span>

                  </motion.button>
                ))}

              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </div>

      {/* FULLSCREEN PHOTO PREVIEW */}
      <AnimatePresence>
        {selectedPhoto !== null && selectedEvent && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-xl sm:p-8"
            onClick={() => setSelectedPhoto(null)}
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close preview"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:rotate-90 hover:bg-white/20"
            >
              <X size={24} />
            </button>

            {/* PHOTO COUNT */}
            <div className="absolute left-5 top-5 z-20 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur-lg">
              {selectedPhoto + 1} / {selectedEvent.images.length}
            </div>

            {/* PREVIOUS BUTTON */}
            {selectedEvent.images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevPhoto();
                }}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-indigo-700 shadow-xl transition hover:scale-110 sm:left-8 sm:h-14 sm:w-14"
              >
                <ChevronLeft size={27} />
              </button>
            )}

            {/* MAIN IMAGE */}
            <motion.img
              key={selectedPhoto}
              src={selectedEvent.images[selectedPhoto]}
              alt={`${selectedEvent.title} ${selectedPhoto + 1}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
            />

            {/* NEXT BUTTON */}
            {selectedEvent.images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextPhoto();
                }}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-indigo-700 shadow-xl transition hover:scale-110 sm:right-8 sm:h-14 sm:w-14"
              >
                <ChevronRight size={27} />
              </button>
            )}

            {/* EVENT TITLE */}
            <div className="absolute bottom-5 left-5 right-5 text-center">
              <p className="text-sm font-bold text-white sm:text-base">
                {selectedEvent.title}
              </p>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Gallery;
