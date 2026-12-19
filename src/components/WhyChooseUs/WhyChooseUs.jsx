import { motion } from "framer-motion";
import {
  Sparkles,
  CalendarCheck,
  Phone,
  ArrowUpRight,
  Star,
} from "lucide-react";
import whyToJoinUs from "../../assets/whyToJoinUs.jpeg";
const benefits = [
  {
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop&q=85",
    title: "Practical English Speaking",
    description: "Learn real-life English without relying on bookish language.",
  },
  {
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop&q=85",
    title: "Speak in 15–30 Days",
    description: "Build speaking confidence through regular practice and guidance.",
  },
  {
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop&q=85",
    title: "Daily Conversation Practice",
    description: "Practice everyday conversations and improve your fluency.",
  },
  {
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&h=400&fit=crop&q=85",
    title: "Personality Development",
    description: "Improve communication, confidence, and your overall personality.",
  },
  {
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=400&fit=crop&q=85",
    title: "Public Speaking",
    description: "Develop stage confidence and overcome hesitation.",
  },
  {
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop&q=85",
    title: "Friendly Learning Environment",
    description: "Learn comfortably with supportive trainers and fellow students.",
  },
  {
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop&q=85",
    title: "Personal Attention",
    description: "Get additional guidance according to your learning needs.",
  },
  {
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&q=85",
    title: "Affordable Fees",
    description: "Learn valuable communication skills with an affordable fee structure.",
  },
  {
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=400&fit=crop&q=85",
    title: "Interview Preparation",
    description: "Prepare for interviews and improve your career opportunities.",
  },
  {
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop&q=85",
    title: "Smart Skills Training",
    description: "Combine English communication with practical skills.",
  },
  {
    image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&h=400&fit=crop&q=85",
    title: "Activities & Competitions",
    description: "Participate in engaging activities that build confidence.",
  },
  {
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop&q=85",
    title: "Real-Life Learning",
    description: "Focus on practical communication skills for everyday situations.",
  },
];

const highlights = [
  {
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=90",
    title: "3 Days Demo Classes",
    description: "Experience our teaching approach before committing to a course.",
  },
  {
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=90",
    title: "Satisfaction-Based Training",
    description: "A learning experience designed around student satisfaction.",
  },
  {
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=90",
    title: "3-Month Training Module",
    description: "A structured 90-day training program.",
  },
  {
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1000&q=90",
    title: "7-Day Speaking Challenge",
    description: "Start practicing spoken English from day one.",
  },
];

const WhyChooseUs = () => {
  return (
    <section
      id="why-us"
      className="relative isolate overflow-hidden bg-slate-50 py-24"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

       
{/* WHY TO JOIN US - HERO STYLE SECTION */}
<div className="grid items-center gap-16 lg:grid-cols-2">

  {/* LEFT IMAGE SECTION */}
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="relative mx-auto w-full max-w-md"
  >
    {/* Main Image */}
    <div className="relative overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl">
  <img
    src={whyToJoinUs}
    alt="Why To Join Us"
    className="h-[450px] w-full object-cover sm:h-[550px]"
  />
</div>

    {/* Floating Card */}
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute -bottom-7 -left-4 rounded-2xl border border-white/80 bg-white/80 p-4 shadow-xl backdrop-blur-2xl sm:-left-10 sm:p-5"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-xl text-white">
          🎓
        </div>

        <div>
          <h3 className="font-bold text-slate-800">
            Learn With Confidence
          </h3>
          <p className="text-xs text-slate-500">
            Build your brighter future
          </p>
        </div>
      </div>
    </motion.div>

    {/* Top Badge */}
    <div className="absolute -right-3 top-8 rounded-2xl border border-white/80 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-7">
      <div className="flex items-center gap-2">
        <Sparkles size={18} className="text-amber-500" />
        <span className="text-sm font-bold text-slate-700">
          Smart Learning
        </span>
      </div>
    </div>
  </motion.div>

  {/* RIGHT CONTENT SECTION */}
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="text-center lg:text-left"
  >
    <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/50 px-5 py-2.5 text-lg font-bold text-indigo-700 shadow-lg backdrop-blur-xl">
      <Sparkles size={17} />
      WHY TO JOIN US?
    </span>

    <h1 className="mt-7 text-4xl font-black leading-[1.3] tracking-tight text-slate-900 md:text-5xl">
      जो मेहनत से नहीं डरते,
      <span className="text-indigo-600">
        {" "}सफलता उन्हीं के कदम चूमती है।
      </span>
    </h1>

    <h2 className="mt-5 text-3xl font-black leading-[1.3] md:text-4xl">
      <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
        सिर्फ 7 दिन में
      </span>
      <span className="text-purple-600">
        {" "}आप भी बोलेंगे अंग्रेज़ी!
      </span>
    </h2>

    <p className="mt-6 text-base leading-8 text-slate-600">
      Learn practical English speaking, improve your personality
      and build confidence with our expert trainers.
      Start your journey towards a brighter future today!
    </p>

    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/40 px-5 py-3 shadow-md backdrop-blur-lg">
      <Star size={17} className="fill-amber-400 text-amber-400" />
      <p className="text-sm font-bold text-indigo-700">
        Speak Better • Grow Faster • Achieve More
      </p>
    </div>
  </motion.div>

</div>


        
{/* BENEFITS GRID */}
<div className="mt-20 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
  {benefits.map((item, index) => (
    <motion.div
      key={item.title}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.08,
      }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-xl shadow-indigo-900/10 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-900/20"
    >
      {/* LARGE IMAGE */}
      <div className="relative h-[260px] overflow-hidden sm:h-[280px] lg:h-[300px]">

        <img
  src={item.image}
  alt={item.title}
  loading="lazy"
  decoding="async"
  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
/>

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

        {/* CARD NUMBER */}
        <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/20 text-sm font-extrabold text-white shadow-lg backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* CONTENT */}
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">

          <h3 className="max-w-[90%] text-xl font-extrabold leading-snug text-white sm:text-2xl">
            {item.title}
          </h3>

          {/* BOTTOM LINE */}
          <div className="mt-4 flex items-center justify-between">
            <div className="h-1 w-12 rounded-full bg-gradient-to-r from-indigo-400 to-blue-400 transition-all duration-500 group-hover:w-24" />

            {/* ARROW */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white shadow-lg backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-indigo-600">
              <ArrowUpRight size={20} />
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  ))}
</div>


        {/* SPECIAL HIGHLIGHTS */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-28"
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/50 px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-md backdrop-blur-xl">
              <Sparkles size={16} />
              Our Special Highlights
            </span>

            <h2 className="mt-7 text-3xl font-black text-slate-900 md:text-5xl">
              Where Learning Meets
              <span className="block bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Confidence & Success
              </span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-700">
              English is not just a language… it’s your gateway to confidence, success, and global opportunities
            </p>
          </div>

          {/* Highlight Cards */}
          
<div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
  {highlights.map((item, index) => (
    <motion.div
      key={item.title}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-xl shadow-indigo-900/10 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-900/20"
    >
      {/* LARGE IMAGE */}
      <div className="relative h-[260px] overflow-hidden sm:h-[280px] lg:h-[300px]">
        <img
  src={item.image}
  alt={item.title}
  loading="lazy"
  decoding="async"
  className="h-full w-full object-cover object-center"
/>

        {/* IMAGE GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

        {/* HEADING */}
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="text-xl font-extrabold leading-snug text-white sm:text-2xl">
            {item.title}
          </h3>

          <div className="mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-indigo-400 to-blue-400 transition-all duration-500 group-hover:w-20" />
        </div>
      </div>
    </motion.div>
  ))}
</div>

        </motion.div>

        {/* PREMIUM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-24 overflow-hidden rounded-[2rem] border border-white/30 bg-gradient-to-br from-indigo-700 via-blue-700 to-indigo-900 px-6 py-16 text-center text-white shadow-2xl shadow-indigo-900/20 sm:px-12"
        >
          {/* CTA Background Effects */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-400/30 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-purple-400/30 blur-[100px]" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-white/15 shadow-lg backdrop-blur-xl">
              <Sparkles size={32} className="text-yellow-300" />
            </div>

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
              Your Future Starts Here
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
              Don't Just Learn English...
              <span className="mt-3 block text-blue-200">
                Transform Your Personality!
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
              English is more than a language. It's a gateway to
              confidence, success, and global opportunities.
            </p>

            <p className="mt-7 text-lg font-bold text-white">
              💎 Join Today & Speak with Confidence Tomorrow!
            </p>

            <a
              href="tel:9009990972"
              className="group mt-9 inline-flex items-center justify-center gap-3 rounded-xl border border-white/80 bg-white px-8 py-4 font-extrabold text-indigo-700 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-2xl"
            >
              <Phone size={20} />
              Call Now: 9009990972

              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <p className="mt-8 text-xs font-semibold tracking-wider text-blue-200">
              IMMENSE EDUCATION HUB
              <span className="mx-2">•</span>
              WHERE LEARNING MEETS SUCCESS
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
