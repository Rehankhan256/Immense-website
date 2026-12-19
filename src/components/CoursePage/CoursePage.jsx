
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  BookOpen,
  Clock,
  GraduationCap,
  Languages,
  Monitor,
  Calculator,
  BriefcaseBusiness,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  MessageCircle,
  Users,
  Target,
  Award,
  X,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";

import { courses } from "../courses/CourseData";

// Replace with your institute's WhatsApp number.
// Include country code without + or spaces.
const WHATSAPP_NUMBER = "919009990972";

const categories = [
  { name: "All Courses", icon: BookOpen },
  { name: "English", icon: Languages },
  { name: "Computer", icon: Monitor },
  { name: "Accounting", icon: Calculator },
];

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced", "Professional"];

const faqs = [
  {
    question: "How can I join a course?",
    answer:
      "You can contact our institute through WhatsApp or submit an admission enquiry. Our team can guide you about available courses and batches.",
  },
  {
    question: "Do I need previous experience?",
    answer:
      "Many of our courses are suitable for beginners. Check the course level and contact us if you need help choosing the right course.",
  },
  {
    question: "What is the duration of the courses?",
    answer:
      "Course duration depends on the selected program. You can find the duration on each course card.",
  },
  {
    question: "Can I ask about fees and batch timings?",
    answer:
      "Yes. Contact us through WhatsApp to ask about current fees, batch timings and seat availability.",
  },
  {
    question: "Will I get practical learning?",
    answer:
      "Our course information includes practical topics and exercises wherever applicable. Contact the institute for the learning format of a specific course.",
  },
];

const getCategory = (course) => {
  if (course.category) return course.category;

  const title = course.title.toLowerCase();

  if (title.includes("english")) return "English";
  if (title.includes("tally") || title.includes("account")) return "Accounting";

  return "Computer";
};

const getDurationGroup = (duration = "") => {
  const value = duration.toLowerCase();

  if (value.includes("45")) return "45 Days";
  if (value.includes("2")) return "2 Months";

  return duration;
};

const createWhatsAppLink = (message) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const getCourseStyle = (course) => {
  const category = getCategory(course);

  const styles = {
    English: {
      icon: Languages,
      color: "bg-blue-100 text-blue-600",
    },
    Computer: {
      icon: Monitor,
      color: "bg-purple-100 text-purple-600",
    },
    Accounting: {
      icon: Calculator,
      color: "bg-orange-100 text-orange-600",
    },
  };

  return styles[category] || {
    icon: BookOpen,
    color: "bg-indigo-100 text-indigo-600",
  };
};

const courseImages = {
  English:
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300",

  Computer:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300",

  Accounting:
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300",
};

const CoursePage = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const [activeLevel, setActiveLevel] = useState("All Levels");
  const [activeDuration, setActiveDuration] = useState("All Durations");
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const category = getCategory(course);

      const matchesCategory =
        activeCategory === "All Courses" ||
        category === activeCategory;

      const matchesLevel =
        activeLevel === "All Levels" ||
        course.level === activeLevel;

      const matchesDuration =
        activeDuration === "All Durations" ||
        getDurationGroup(course.duration) === activeDuration;

      const searchText =
        `${course.title} ${course.description} ${category} ${(course.options || []).join(" ")}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase().trim());

      return (
        matchesCategory &&
        matchesLevel &&
        matchesDuration &&
        matchesSearch
      );
    });
  }, [search, activeCategory, activeLevel, activeDuration]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All Courses");
    setActiveLevel("All Levels");
    setActiveDuration("All Durations");
    setExpandedCourse(null);
  };

  const handleEnquiry = (courseName = "") => {
    const message = courseName
      ? `Hello, I am interested in the ${courseName} course. Please share the fees, batch timings and admission details.`
      : "Hello, I would like to know more about your courses and admission process.";

    window.open(createWhatsAppLink(message), "_blank", "noopener,noreferrer");
  };

  const scrollToCourses = () => {
    document.getElementById("course-catalogue")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="relative isolate overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50">

      {/* ================= HERO SECTION ================= */}

      <section className="relative isolate overflow-hidden py-24 md:py-32">

        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-purple-300/30 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-300/40 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-5 py-2 text-sm font-bold text-green-700 shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              Admissions Open
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight theme-heading sm:text-5xl lg:text-6xl">
              Discover Courses
              <span className="mt-2 block bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                That Shape Your Future
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 theme-description md:text-lg">
              Build confidence, develop practical skills and prepare
              yourself for new opportunities with our English,
              computer and professional courses.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                onClick={scrollToCourses}
                className="theme-button inline-flex items-center gap-2 rounded-xl px-7 py-4 font-bold shadow-lg transition hover:-translate-y-1"
              >
                Explore Courses
                <ArrowRight size={19} />
              </button>

              <button
                onClick={() => handleEnquiry()}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white/70 px-7 py-4 font-bold text-indigo-700 shadow-sm transition hover:-translate-y-1 hover:bg-white"
              >
                <MessageCircle size={19} />
                Enquire Now
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm font-semibold theme-description">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-green-600" />
                Skill-focused learning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-green-600" />
                Beginner-friendly options
              </span>
            </div>
          </motion.div>

          
<motion.div
  initial={{ opacity: 0, scale: 0.92 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
  className="relative mx-auto w-full max-w-lg"
>
  {/* BACKGROUND GLOW */}
  <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-r from-indigo-300/30 to-purple-300/30 blur-2xl" />

  <div className="glass-card relative overflow-hidden rounded-[2rem] p-5 sm:p-7">

    {/* HEADER */}
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-semibold text-indigo-600">
          START LEARNING
        </p>

        <h3 className="mt-2 text-2xl font-extrabold theme-heading">
          Your Next Chapter
        </h3>
      </div>

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
        <GraduationCap size={30} />
      </div>
    </div>

    {/* CATEGORY IMAGE CARDS */}
    <div className="mt-7 grid grid-cols-2 gap-4">

      {[
        {
          image:
            "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=90",
          title: "English",
          description: "Communication Skills",
        },
        {
          image:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=90",
          title: "Computer",
          description: "Digital Skills",
        },
        {
          image:
            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=90",
          title: "Accounting",
          description: "Business Skills",
        },
        {
          image:
            "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=90",
          title: "Professional",
          description: "Career Development",
        },
      ].map((item, index) => (

        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.2 + index * 0.1,
            duration: 0.5,
          }}
          whileHover={{ y: -5 }}
          className="group relative h-[155px] overflow-hidden rounded-2xl bg-slate-900 shadow-md sm:h-[175px]"
        >

          {/* FULL IMAGE */}
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* DARK GRADIENT */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

          {/* CARD CONTENT */}
          <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">

            <h4 className="text-base font-extrabold text-white sm:text-lg">
              {item.title}
            </h4>

            <p className="mt-1 text-[10px] font-medium text-white/80 sm:text-xs">
              {item.description}
            </p>

            <div className="mt-2 h-1 w-8 rounded-full bg-indigo-400 transition-all duration-500 group-hover:w-16" />

          </div>

        </motion.div>

      ))}

    </div>

    {/* BOTTOM CTA */}
    <div className="mt-5 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-5 text-white shadow-lg">

      <Sparkles size={27} className="shrink-0" />

      <div>
        <h4 className="font-bold">
          Learn Today. Lead Tomorrow.
        </h4>

        <p className="mt-1 text-xs text-indigo-100">
          Take your first step towards a better future.
        </p>
      </div>

    </div>

  </div>
</motion.div>


        </div>
      </section>

      {/* ================= COURSE CATEGORIES ================= */}

      

<section className="py-16">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* TOP HEADING - RESTORED */}
    <div className="text-center">
      <span className="font-bold uppercase tracking-widest text-indigo-600">
        Explore Categories
      </span>

      <h2 className="mt-3 text-3xl font-extrabold theme-heading md:text-4xl">
        Find Your Area of Interest
      </h2>

      <p className="mx-auto mt-4 max-w-2xl leading-7 theme-description">
        Choose a learning category and explore courses
        that match your interests and goals.
      </p>
    </div>

    {/* CATEGORY IMAGE CARDS */}
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

      {categories
        .filter((category) => category.name !== "All Courses")
        .map((category, index) => {

          const count = courses.filter(
            (course) => getCategory(course) === category.name
          ).length;

          const categoryImages = {
            English:
              "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=90",

            Computer:
              "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=90",

            Accounting:
              "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=90",

            Professional:
              "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=90",
          };

          const categoryImage =
            categoryImages[category.name] ||
            "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1000&q=90";

          return (
            <motion.button
              key={category.name}
              type="button"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => {
                setActiveCategory(category.name);
                scrollToCourses();
              }}
              className="group relative h-[280px] w-full overflow-hidden rounded-3xl bg-slate-900 text-left shadow-xl shadow-indigo-950/10"
            >

              {/* FULL COVER IMAGE */}
              <img
                src={categoryImage}
                alt={category.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />

              {/* DARK GRADIENT */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-95 transition-opacity duration-300 group-hover:opacity-100" />

              {/* TOP LABEL */}
              <div className="absolute left-5 top-5">
                <span className="rounded-full border border-white/30 bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  Explore Category
                </span>
              </div>

              {/* BOTTOM CONTENT */}
              <div className="absolute inset-x-0 bottom-0 p-6">

                <h3 className="text-2xl font-black text-white sm:text-3xl">
                  {category.name}
                </h3>

                <div className="mt-2 flex items-center justify-between">

                  <p className="text-sm font-medium text-white/80">
                    {count} {count === 1 ? "Course" : "Courses"} Available
                  </p>

                  {/* ARROW */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-indigo-700">
                    <ArrowRight size={21} />
                  </div>

                </div>

                {/* DECORATIVE LINE */}
                <div className="mt-5 h-1 w-12 rounded-full bg-indigo-400 transition-all duration-500 group-hover:w-24" />

              </div>

            </motion.button>
          );
        })}

    </div>

  </div>
</section>



      {/* ================= COURSE CATALOGUE ================= */}

      


<section id="course-catalogue" className="scroll-mt-24 py-20">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* SECTION HEADING */}
    <div className="text-center">
      <span className="font-bold uppercase tracking-widest text-indigo-600">
        Our Learning Programs
      </span>

      <h2 className="mt-3 text-3xl font-extrabold theme-heading md:text-5xl">
        Explore Our Courses
      </h2>

      <p className="mx-auto mt-5 max-w-2xl leading-8 theme-description">
        Explore course details, discover what you will learn
        and find the right program for your goals.
      </p>
    </div>

    {/* SEARCH AND FILTERS */}
    <div className="glass-card mt-12 rounded-3xl p-5 sm:p-7">
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr_1fr]">

        {/* SEARCH */}
        <div>
          <label className="mb-2 block text-sm font-bold theme-heading">
            Search Courses
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <Search size={20} className="text-indigo-500" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search English, Tally, Computer..."
              className="w-full bg-transparent text-sm text-slate-800 outline-none"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={17} className="text-slate-500" />
              </button>
            )}
          </div>
        </div>

        {/* LEVEL FILTER */}
        <div>
          <label className="mb-2 block text-sm font-bold theme-heading">
            Difficulty Level
          </label>

          <select
            value={activeLevel}
            onChange={(e) => setActiveLevel(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500"
          >
            {levels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        {/* DURATION FILTER */}
        <div>
          <label className="mb-2 block text-sm font-bold theme-heading">
            Course Duration
          </label>

          <select
            value={activeDuration}
            onChange={(e) => setActiveDuration(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500"
          >
            <option>All Durations</option>
            <option>45 Days</option>
            <option>2 Months</option>
          </select>
        </div>

      </div>

      {/* CATEGORY BUTTONS */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <span className="mr-1 flex items-center gap-2 text-sm font-bold theme-heading">
          <SlidersHorizontal size={17} />
          Categories:
        </span>

        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => setActiveCategory(category.name)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              activeCategory === category.name
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
            }`}
          >
            {category.name}
          </button>
        ))}

        <button
          onClick={clearFilters}
          className="ml-auto flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-700"
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>
    </div>

    {/* RESULTS HEADING */}
    <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 className="text-2xl font-bold theme-heading">
          Available Programs
        </h3>

        <p className="mt-1 text-sm theme-description">
          Showing {filteredCourses.length} of {courses.length} courses
        </p>
      </div>

      <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-bold text-indigo-700">
        {filteredCourses.length} Results
      </span>
    </div>

    {/* IMPROVED COURSE CARDS */}
    {filteredCourses.length > 0 ? (

      <div className="mt-8 grid items-start gap-7 md:grid-cols-2 xl:grid-cols-3">

        {filteredCourses.map((course, index) => {

          const isExpanded = expandedCourse === course.id;
          const courseCategory = getCategory(course);

          const categoryImages = {
            English:
              "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=90",
            Computer:
              "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=90",
            Accounting:
              "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=90",
            Professional:
              "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=90",
          };

          const courseImage =
            course.image ||
            categoryImages[courseCategory] ||
            "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1000&q=90";

          return (
            <motion.article
              key={course.id}
              layout
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              whileHover={{ y: -6 }}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg shadow-indigo-950/5 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-950/10"
            >

              {/* LARGE COURSE IMAGE */}
              <div className="relative h-[230px] overflow-hidden sm:h-[250px]">

                <img
                  src={courseImage}
                  alt={course.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  {courseCategory}
                </span>

                <div className="absolute bottom-5 left-5">
                  <span className="text-sm font-semibold text-white/90">
                    Learn Today. Grow Tomorrow.
                  </span>
                </div>

              </div>

              {/* CARD CONTENT */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">

                <h3 className="text-xl font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-indigo-700 sm:text-2xl">
                  {course.title}
                </h3>

                {/* DURATION AND LEVEL */}
                <div className="mt-4 flex flex-wrap gap-2">

                  <span className="flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700">
                    <Clock size={15} />
                    {course.duration}
                  </span>

                  <span className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
                    <GraduationCap size={15} />
                    {course.level}
                  </span>

                </div>

                {/* MOTIVATIONAL LINE */}
                <p className="mt-5 text-sm font-semibold leading-6 text-slate-600">
                  Build Confidence. Shape Your Future.
                </p>

                {/* LEARNING HIGHLIGHTS */}
                <div className="mt-5">
                  <h4 className="text-sm font-bold text-slate-900">
                    What You'll Learn
                  </h4>

                  <ul className="mt-3 space-y-2">
                    {(course.options || []).slice(0, 3).map((option, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-green-600"
                        />
                        <span>{option.trim()}</span>
                      </li>
                    ))}
                  </ul>

                  {(course.options || []).length > 3 && (
                    <p className="mt-3 text-xs font-bold text-indigo-600">
                      + {course.options.length - 3} more topics
                    </p>
                  )}
                </div>

                <div className="mt-auto" />

                {/* ACTION BUTTONS */}
                <div className="mt-7 grid grid-cols-2 gap-3">

                  <button
                    onClick={() =>
                      setExpandedCourse(isExpanded ? null : course.id)
                    }
                    aria-expanded={isExpanded}
                    className="flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white px-3 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
                  >
                    {isExpanded ? "Show Less" : "View Syllabus"}

                    {isExpanded ? (
                      <ChevronUp size={16} />
                    ) : (
                      <ChevronDown size={16} />
                    )}
                  </button>

                  <button
                    onClick={() => handleEnquiry(course.title)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-3 py-3 text-sm font-bold text-white shadow-md transition hover:shadow-lg"
                  >
                    Enquire
                    <ArrowRight size={16} />
                  </button>

                </div>

                {/* EXPANDABLE SYLLABUS */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >

                      <div className="mt-6 border-t border-slate-200 pt-5">

                        <h4 className="flex items-center gap-2 font-bold text-slate-900">
                          <BookOpen size={19} className="text-indigo-600" />
                          Complete Course Syllabus
                        </h4>

                        <div className="mt-4 space-y-3">
                          {(course.options || []).map((option, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3 rounded-xl bg-slate-50 p-3"
                            >
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700">
                                {String(i + 1).padStart(2, "0")}
                              </span>

                              <p className="pt-1 text-sm font-medium text-slate-600">
                                {option.trim()}
                              </p>
                            </div>
                          ))}
                        </div>

                        <p className="mt-5 text-xs leading-6 text-slate-500">
                          Contact our institute for complete course
                          details, batch timings and admission information.
                        </p>

                        <button
                          onClick={() => handleEnquiry(course.title)}
                          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-bold text-white transition hover:bg-green-700"
                        >
                          <MessageCircle size={18} />
                          Enquire About This Course
                        </button>

                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

            </motion.article>
          );
        })}

      </div>

    ) : (

      /* NO RESULTS */
      <div className="mt-10 rounded-3xl border border-white/70 bg-white/50 px-6 py-16 text-center">

        <Search size={45} className="mx-auto text-indigo-500" />

        <h3 className="mt-5 text-2xl font-bold theme-heading">
          No Courses Found
        </h3>

        <p className="mt-3 theme-description">
          We couldn't find a course matching your search.
          Try changing your filters.
        </p>

        <button
          onClick={clearFilters}
          className="mt-6 rounded-xl bg-indigo-600 px-7 py-3 font-bold text-white transition hover:bg-indigo-700"
        >
          Clear All Filters
        </button>

      </div>

    )}

  </div>
</section>



      {/* ================= WHY CHOOSE US ================= */}

      

<section className="py-20">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* SECTION HEADING */}
    <div className="text-center">
      <span className="font-bold uppercase tracking-widest text-indigo-600">
        Our Learning Approach
      </span>

      <h2 className="mt-3 text-3xl font-extrabold theme-heading md:text-5xl">
        Why Choose Our Institute?
      </h2>

      <p className="mx-auto mt-5 max-w-2xl leading-8 theme-description">
        Learning should help you develop useful skills
        and become more confident in your abilities.
      </p>
    </div>

    {/* FEATURE CARDS */}
    <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

      {[
        {
          image:
            "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1000&q=90",
          title: "Goal-Oriented Learning",
          description:
            "Learn skills that connect with your personal and professional goals.",
          tagline: "Learn With A Purpose",
        },
        {
          image:
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=90",
          title: "Student-Focused",
          description:
            "Choose learning programs according to your current skill level.",
          tagline: "Your Growth Matters",
        },
        {
          image:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=90",
          title: "Practical Skills",
          description:
            "Explore useful computer, communication and professional topics.",
          tagline: "Learn By Doing",
        },
        {
          image:
            "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=90",
          title: "Skill Development",
          description:
            "Build knowledge and confidence through structured learning.",
          tagline: "Build A Better Future",
        },
      ].map((item, index) => {

        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            whileHover={{ y: -8 }}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg shadow-indigo-950/5 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-950/10"
          >

            {/* LARGE IMAGE */}
            <div className="relative h-[230px] overflow-hidden">

              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />

              {/* IMAGE GRADIENT */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />

              {/* NUMBER */}
              <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/20 text-sm font-extrabold text-white backdrop-blur-md">
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* IMAGE TEXT */}
              <div className="absolute bottom-5 left-5 right-5">

                <span className="text-xs font-bold uppercase tracking-widest text-indigo-200">
                  {item.tagline}
                </span>

                <h3 className="mt-2 text-xl font-extrabold leading-snug text-white sm:text-2xl">
                  {item.title}
                </h3>

              </div>

            </div>

            {/* CONTENT AREA */}
            <div className="flex flex-1 flex-col p-6">

              <p className="text-sm leading-7 text-slate-600">
                {item.description}
              </p>

              {/* BOTTOM DECORATIVE LINE */}
              <div className="mt-auto pt-6">
                <div className="h-1 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-500 group-hover:w-24" />
              </div>

            </div>

          </motion.div>
        );
      })}

    </div>

  </div>
</section>



      {/* ================= FAQ SECTION ================= */}

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <span className="font-bold uppercase tracking-widest text-indigo-600">
              Need Help?
            </span>

            <h2 className="mt-4 text-3xl font-extrabold theme-heading md:text-5xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-5 max-w-lg leading-8 theme-description">
              Have questions about courses, admission, duration
              or batch timings? Find answers here.
            </p>

            <button
              onClick={() => handleEnquiry()}
              className="theme-button mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-bold"
            >
              Ask a Question
              <MessageCircle size={18} />
            </button>
          </div>

          <div className="space-y-4">

            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="glass-card overflow-hidden rounded-2xl"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span className="font-bold theme-heading">
                      {faq.question}
                    </span>

                    {isOpen ? (
                      <ChevronUp className="shrink-0 text-indigo-600" />
                    ) : (
                      <ChevronDown className="shrink-0 text-indigo-600" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-white/70 px-5 py-5 text-sm leading-7 theme-description sm:px-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* ================= ADMISSION CTA ================= */}

      <section id="admission" className="px-6 pb-24 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-700 via-blue-700 to-purple-700 px-7 py-14 text-center shadow-2xl sm:px-14 sm:py-20"
        >

          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-purple-300/20 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
              <GraduationCap size={34} />
            </div>

            <h2 className="mt-7 text-3xl font-extrabold text-white md:text-5xl">
              Ready to Start Learning?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
              Take the first step towards developing new skills.
              Contact us to learn more about courses and admissions.
            </p>

            <button
              onClick={() => handleEnquiry()}
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-indigo-700 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <MessageCircle size={20} />
              Enquire on WhatsApp
              <ArrowRight size={18} />
            </button>
          </div>

        </motion.div>
      </section>

    </main>
  );
};

export default CoursePage;
