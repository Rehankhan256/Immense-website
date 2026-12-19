import { Navigation } from "lucide-react";
import { motion } from "framer-motion";

const ContactLocation = () => {
  const address =
    "185, Khizrabad Colony, Khajrana, Indore, Madhya Pradesh 452016, India";

  const directionsURL =
    "https://www.google.com/maps/dir/?api=1&destination=185%2C+Khizrabad+Colony%2C+Khajrana%2C+Indore%2C+Madhya+Pradesh+452016%2C+India&travelmode=driving";

  const mapURL =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2602.07670074031!2d75.91239049043324!3d22.73224928955748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962e3765a24a24d%3A0x1e504c040e40ec1c!2sSUPER%20MARKET!5e0!3m2!1sen!2sin!4v1797145171765!5m2!1sen!2sin";

  return (
    <section className="hero-bg relative isolate overflow-hidden py-20 md:py-24">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >

          {/* Location Badge */}
          <span className="inline-flex items-center gap-3 rounded-full border border-white/80 bg-white/60 px-5 py-2 text-sm font-semibold text-indigo-700 shadow-sm backdrop-blur-xl">

            <img
              src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=100&h=100&q=80"
              alt="Location"
              className="h-8 w-8 rounded-full object-cover"
              loading="eager"
            />

            Find Our Location
          </span>

          <h2 className="mt-6 text-4xl font-extrabold theme-heading md:text-5xl">
            Visit Our{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Institute
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 theme-description md:text-lg">
            We would love to meet you! Visit our institute
            and take the first step towards your learning journey.
          </p>
        </motion.div>

        {/* Location Content */}
        <div className="grid items-stretch gap-8 lg:grid-cols-2">

          {/* LEFT SIDE - ADDRESS */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card flex flex-col justify-center rounded-[2rem] p-8 md:p-12"
          >

            {/* Address */}
            <div className="flex items-start gap-5">

              {/* Address Image */}
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-indigo-100 shadow-lg ring-2 ring-white transition duration-300 hover:scale-110">
                <img
                  src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=200&h=200&q=80"
                  alt="Institute Address"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold theme-heading">
                  Our Address
                </h3>

                <p className="mt-3 leading-7 theme-description">
                  185, Khizrabad Colony,
                  <br />
                  Khajrana, Indore,
                  <br />
                  Madhya Pradesh 452016,
                  <br />
                  India.
                </p>
              </div>

            </div>

            <div className="my-9 border-t border-white/80" />

            {/* Working Hours */}
            <div className="flex items-start gap-5">

              {/* Working Hours Image */}
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-purple-100 shadow-lg ring-2 ring-white transition duration-300 hover:scale-110">
                <img
                  src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=200&h=200&q=80"
                  alt="Working Hours"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold theme-heading">
                  Working Hours
                </h3>

                <p className="mt-3 leading-7 theme-description">
                  Monday – Saturday
                  <br />
                  10:00 AM – 10:00 PM
                </p>
              </div>

            </div>

            {/* Directions Button */}
            <a
              href={directionsURL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex w-fit items-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-7 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Navigation size={20} />
              Get Directions
            </a>

          </motion.div>

          {/* RIGHT SIDE - MAP */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card relative min-h-[350px] overflow-hidden rounded-[2rem] p-2 md:min-h-[480px]"
          >

            <iframe
              title="Institute Location - Khajrana, Indore"
              src={mapURL}
              className="h-full min-h-[350px] w-full rounded-[1.5rem] md:min-h-[480px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactLocation;
