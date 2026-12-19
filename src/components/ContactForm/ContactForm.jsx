
import { useState } from "react";
import {
  Send,
  Sparkles,
  GraduationCap,
} from "lucide-react";

import { motion } from "framer-motion";
import { courseOptions } from "./CourseList";

const WHATSAPP_NUMBER = "919009990972";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    batch: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = `
📚 *New Admission Enquiry*

👤 Name: ${form.name}
📞 Mobile: ${form.phone}
📧 Email: ${form.email || "Not Provided"}
🎓 Course: ${form.course}
🕒 Preferred Batch: ${form.batch || "Not Selected"}

📝 Message:
${form.message || "No message"}
`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setForm({
      name: "",
      phone: "",
      email: "",
      course: "",
      batch: "",
      message: "",
    });
  };

  const inputClass =
    "w-full rounded-xl border border-white/80 bg-white/60 px-4 py-3.5 text-slate-800 placeholder:text-slate-400 outline-none backdrop-blur-lg transition duration-300 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100";

  // BENEFIT IMAGES
  const benefits = [
    {
      image:
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=90",
      title: "Experienced & Friendly Trainers",
      desc: "Learn from dedicated teaching professionals.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=90",
      title: "Practical & Interactive Classes",
      desc: "Build skills through hands-on learning.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=90",
      title: "Flexible Learning Batches",
      desc: "Choose a batch that suits your schedule.",
    },
  ];

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-slate-50 py-24"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            {/* ADMISSIONS BADGE */}
            <span className="inline-flex items-center gap-3 rounded-full border border-white/80 bg-white/50 px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-md backdrop-blur-xl">

              <span className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-indigo-100">
                <img
                  src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=300&q=90"
                  alt="Admissions Open"
                  className="block h-full w-full object-cover"
                  loading="eager"
                />
              </span>

              Admissions Open

            </span>

            {/* HEADING */}
            <h2 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">

              Start Your

              <span className="mt-2 block bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Learning Journey
              </span>

              Today!

            </h2>

            {/* DESCRIPTION */}
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              Join our English Speaking and Computer Courses to develop
              practical skills, boost your confidence, and prepare for
              academic and career success.
            </p>

            {/* BENEFITS - UPDATED IMAGE CARDS */}
            <div className="mt-10 space-y-5">

              {benefits.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ x: 5 }}
                  className="group flex items-center gap-5 overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-3 shadow-md shadow-indigo-950/5 backdrop-blur-lg transition-all duration-300 hover:shadow-xl sm:gap-6 sm:p-4"
                >

                  {/* LARGE BENEFIT IMAGE */}
                  <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-indigo-100 sm:h-28 sm:w-36">

                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* IMAGE OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />

                  </div>

                  {/* BENEFIT CONTENT */}
                  <div className="min-w-0 flex-1">

                    <h3 className="text-base font-extrabold leading-snug text-slate-900 sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                      {item.desc}
                    </p>

                    {/* DECORATIVE LINE */}
                    <div className="mt-3 h-1 w-9 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-500 group-hover:w-16" />

                  </div>

                  {/* ARROW */}
                  <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition-all duration-300 group-hover:rotate-45 group-hover:bg-indigo-600 group-hover:text-white sm:flex">
                    <Send size={17} />
                  </div>

                </motion.div>
              ))}

            </div>

            {/* WHATSAPP CONTACT */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-xl border border-green-200 bg-green-50/80 px-6 py-4 font-bold text-green-700 shadow-sm transition hover:-translate-y-1 hover:bg-green-100"
            >

              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=100&q=85"
                alt="Online Contact"
                className="h-8 w-8 rounded-full object-cover"
                loading="lazy"
              />

              Chat With Us on WhatsApp

            </a>

          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >

            {/* GLASS FORM */}
            <div className="relative rounded-[2rem] border border-white/80 bg-white/45 p-6 shadow-2xl shadow-indigo-900/10 backdrop-blur-2xl sm:p-9">

              {/* FORM HEADER */}
              <div className="mb-8">

                {/* ADMISSION IMAGE */}
                <div className="mb-5 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-indigo-100 shadow-lg ring-2 ring-white">

                  <img
                    src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=300&q=90"
                    alt="Admission Enquiry"
                    className="h-full w-full object-cover"
                    loading="eager"
                  />

                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 md:text-3xl">
                  Admission Enquiry
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Fill out the form and connect with our admission team.
                </p>

              </div>

              {/* FORM */}
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-900">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* PHONE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-900">
                    Mobile Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your mobile number"
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-900">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email (optional)"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* COURSE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-900">
                    Select Course *
                  </label>

                  <select
                    name="course"
                    required
                    value={form.course}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Choose your course</option>

                    {courseOptions.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}

                  </select>
                </div>

                {/* BATCH */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-900">
                    Preferred Batch
                  </label>

                  <select
                    name="batch"
                    value={form.batch}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Choose preferred batch</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-900">
                    Your Message
                  </label>

                  <textarea
                    rows="4"
                    name="message"
                    placeholder="Tell us what you want to learn..."
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-4 font-bold text-white shadow-xl shadow-indigo-500/20 transition hover:from-indigo-700 hover:to-blue-700"
                >

                  <Send
                    size={20}
                    className="transition-transform group-hover:translate-x-1"
                  />

                  Submit Enquiry

                  <Sparkles size={17} />

                </button>

                {/* PRIVACY NOTE */}
                <p className="text-center text-xs leading-5 text-slate-500">
                  Your enquiry will be prepared and sent through WhatsApp.
                </p>

              </form>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
