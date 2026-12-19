import AnnouncementBar from "./AnnouncementBar";
import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";

import NavItem from "./NavItem";
import MobileMenu from "./MobileMenu";
import { navLinks } from "./NavLinks";
import logo from "../../assets/logo.jpeg";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
    <AnnouncementBar />
      <header
        className={`fixed left-0 top-12 z-50 w-full transition-all duration-500 ${
          isScrolled
            ? "border-b border-slate-200/70 bg-white/90 shadow-lg backdrop-blur-xl"
            : "border-b border-slate-200/50 bg-slate-50/95 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

          {/* LOGO */}
          <NavLink
            to="/"
            onClick={() => {
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group flex shrink-0 items-center gap-3"
          >
<img
  src={logo}
  alt="Immense Education Hub"
  className="h-12 w-12 rounded-xl object-cover shadow-md transition duration-300 group-hover:scale-105"
/>
            <div className="hidden sm:block">
              <h2 className="text-lg font-extrabold tracking-tight text-slate-800">
                IMMENSE EDUCATION HUB
              </h2>
            </div>
          </NavLink>

          {/* SOCIAL ICONS - HORIZONTAL BESIDE LOGO */}
          <div className="flex shrink-0 flex-row items-center gap-2">

            {/* Instagram */}
            <a
              href="https://www.instagram.com/immenseeducationhub/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white shadow-md transition duration-300 hover:-translate-y-1 hover:scale-110"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1" fill="currentColor" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/immenseeducationhub/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-md transition duration-300 hover:-translate-y-1 hover:scale-110"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.8v8h3.5Z" />
              </svg>
            </a>

          </div>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-2 lg:flex">
            {navLinks.map((item) => (
              <NavItem key={item.id} item={item} />
            ))}
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex shrink-0 items-center gap-3">

            <Link
              to="/contact"
              className="hidden items-center rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/40 lg:inline-flex"
            >
              Admission Open
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-xl border border-slate-200 bg-white/80 p-2.5 text-slate-800 shadow-sm transition hover:bg-white lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={26} />
            </button>

          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
};

export default Navbar;
