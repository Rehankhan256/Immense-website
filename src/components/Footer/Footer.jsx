
import { Link } from "react-router-dom";

import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  GraduationCap,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

import { motion } from "framer-motion";

import logo from "../../assets/logo.jpeg";

import {
  quickLinks,
  courseLinks,
  contactInfo,
  socialLinks,
} from "./FooterLinks";

const iconMap = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  YouTube: FaYoutube,
  LinkedIn: FaLinkedinIn,
};

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative isolate overflow-hidden bg-slate-950 pt-20 text-slate-300">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Top Gradient Border */}
      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Main Footer Card */}
        <div className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/20 sm:p-12">

          {/* Footer Grid */}
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

            {/* ABOUT SECTION */}
            <div>

              <Link
                to="/"
                onClick={scrollToTop}
                className="group inline-flex items-center gap-3"
              >
                <img
                  src={logo}
                  alt="Immense Education Hub"
                  className="h-14 w-14 rounded-2xl object-cover shadow-lg transition group-hover:scale-105"
                />

                <div>
                  <h2 className="text-lg font-extrabold text-white">
                    Immense Education Hub
                  </h2>

                  <p className="text-xs font-semibold text-blue-400">
                    Learn • Grow • Succeed
                  </p>
                </div>
              </Link>

              <p className="mt-6 text-sm leading-7 text-slate-400">
                We help students achieve academic excellence through
                experienced faculty, modern teaching methods, and
                personalized guidance.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-blue-400">
                <GraduationCap size={18} />
                Build Your Bright Future
              </div>

            </div>

            {/* QUICK LINKS */}
            <div>

              <h3 className="mb-6 text-lg font-extrabold text-white">
                Quick Links
              </h3>

              <div className="mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />

              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      onClick={scrollToTop}
                      className="group flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
                    >
                      <ArrowRight
                        size={15}
                        className="text-blue-500 transition group-hover:translate-x-1"
                      />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>

            {/* COURSES */}
            <div>

              <h3 className="mb-6 text-lg font-extrabold text-white">
                Our Courses
              </h3>

              <div className="mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />

              <ul className="space-y-4">
                {courseLinks.map((course) => (
                  <li key={course.path}>
                    <Link
                      to={course.path}
                      onClick={scrollToTop}
                      className="group flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
                    >
                      <ArrowRight
                        size={15}
                        className="text-blue-500 transition group-hover:translate-x-1"
                      />
                      {course.name}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>

            {/* CONTACT SECTION */}
            <div>

              <h3 className="mb-6 text-lg font-extrabold text-white">
                Contact Us
              </h3>

              <div className="mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />

              <div className="space-y-5">

                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-slate-800 p-2 text-blue-400">
                    <MapPin size={19} />
                  </div>

                  <a
                    href={contactInfo.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pt-1 text-sm leading-6 text-slate-400 transition hover:text-blue-400"
                  >
                    {contactInfo.address}
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-slate-800 p-2 text-blue-400">
                    <Phone size={18} />
                  </div>

                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="text-sm font-medium text-slate-400 transition hover:text-blue-400"
                  >
                    {contactInfo.phone}
                  </a>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-slate-800 p-2 text-blue-400">
                    <Mail size={18} />
                  </div>

                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="break-all text-sm font-medium text-slate-400 transition hover:text-blue-400"
                  >
                    {contactInfo.email}
                  </a>
                </div>

              </div>

              {/* SOCIAL MEDIA */}
              <div className="mt-7 flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = iconMap[social.name];

                  if (!Icon || !social.url) return null;

                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit our ${social.name} page`}
                      title={social.name}
                      whileHover={{
                        y: -5,
                        scale: 1.1,
                      }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-blue-400 shadow-sm transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                    >
                      <Icon size={18} />
                    </motion.a>
                  );
                })}
              </div>

            </div>

          </div>

          {/* FOOTER HIGHLIGHT */}
          <div className="mt-14 rounded-2xl border border-slate-700 bg-gradient-to-r from-blue-600/10 via-cyan-500/10 to-blue-500/10 p-6 text-center">

            <Sparkles
              size={25}
              className="mx-auto mb-3 text-cyan-400"
            />

            <h3 className="text-xl font-extrabold text-white">
              Learn Today, Lead Tomorrow!
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Your success journey starts with the right guidance.
            </p>

            <Link
              to="/contact"
              onClick={scrollToTop}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:shadow-xl"
            >
              Join Our Institute
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

        {/* COPYRIGHT SECTION */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-slate-800 py-8 sm:flex-row">

          <p className="text-center text-sm font-medium text-slate-400">
            © {new Date().getFullYear()} Immense Education Hub.
            All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-1 hover:bg-blue-600"
          >
            Back to Top

            <ArrowUp
              size={18}
              className="transition-transform group-hover:-translate-y-1"
            />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
