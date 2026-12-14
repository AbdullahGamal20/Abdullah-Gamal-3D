"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

import { navLinks, profile } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Display Logo.png
  const [logoSrc, setLogoSrc] = useState(profile.logo);

  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
  });

  // Detect scrolling
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock page scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close mobile menu when navigating
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const [first, ...rest] = profile.name.split(" ");

  const mobileLinks = [{ label: "Home", href: "/" }, ...navLinks];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`glass-nav container-x relative flex h-16 items-center justify-between gap-4 overflow-hidden rounded-2xl px-4 sm:px-6 ${
            scrolled || open ? "is-scrolled" : ""
          }`}
        >
          {/* Logo + Profile */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3"
            aria-label="Home"
          >
            {/* Logo Image */}
            <div className="relative h-11 w-11 shrink-0">
              {/* Logo Glow */}
              <div className="absolute inset-1 rounded-full bg-accent/25 blur-lg transition-all duration-300 group-hover:bg-accent/60" />

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoSrc}
                alt={`${profile.name} logo`}
                width={44}
                height={44}
                onError={() => setLogoSrc(profile.photoFallback)}
                className="relative h-11 w-11 object-contain drop-shadow-[0_2px_8px_rgba(255,106,26,0.35)] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3"
              />
            </div>

            {/* Name */}
            <span className="text-md font-extrabold uppercase tracking-tight">
              {first}
              <span className="text-accent"> . </span>
              {rest.join(" ")}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:block" aria-label="Main">
            <ul className="flex items-center">
              {navLinks.map((l, i) => {
                const active = pathname === l.href;

                return (
                  <li key={l.href} className="relative">
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-baseline gap-1.5 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:text-white ${
                        active ? "text-white" : "text-white/50"
                      }`}
                    >
                      <span className="text-accent">0{i + 1}</span>

                      {l.label}
                    </Link>

                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-accent"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 34,
                        }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggle}
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              title={theme === "dark" ? "Light theme" : "Dark theme"}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-white/80 transition hover:border-accent hover:bg-accent hover:text-on-accent"
            >
              {theme === "dark" ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
              )}
            </button>

            {/* Hire Me */}
            <Link
              target="_blank"
              href="https://www.linkedin.com/in/abdullah-gamal-mohamed/"
              className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex"
            >
              Hire me
              <span className="arrow" aria-hidden>
                →
              </span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform duration-300 ${
                    open ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />

                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-5 bg-current transition-transform duration-300 ${
                    open ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
          {/* Scroll Progress Bar */}
          <motion.div
            style={{ scaleX: progress }}
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-accent to-accent-2"
          />
        </div>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-6 pt-24 md:hidden"
          >
            <ul>
              {mobileLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 * i + 0.05,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-b border-line"
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`display flex items-baseline gap-4 py-4 text-5xl ${
                      pathname === l.href ? "text-accent" : ""
                    }`}
                  >
                    <span className="font-mono text-xs tracking-widest text-white/40">
                      0{i + 1}
                    </span>

                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Mobile Hire Me */}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-8 w-full"
            >
              Hire me
              <span className="arrow" aria-hidden>
                →
              </span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
