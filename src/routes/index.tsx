import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ActivityIcon,
  Award01Icon,
  Bone01Icon,
  Calendar01Icon,
  CheckmarkCircle01Icon,
  ClipboardListIcon,
  Clock01Icon,
  Facebook01Icon,
  HeartPulseIcon,
  InstagramIcon,
  Linkedin01Icon,
  Mail01Icon,
  Location01Icon,
  Menu01Icon,
  MicroscopeIcon,
  Call02Icon,
  Shield01Icon,
  StethoscopeIcon,
  UserGroupIcon,
  Cancel01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import logoImg from "@/assets/images/orthocare_logo_1784023897811.jpg";
import drRobertChenImg from "@/assets/images/dr_robert_chen_1784023925485.jpg";
import drAmandaRossImg from "@/assets/images/dr_amanda_ross_1784023938573.jpg";
import drMarcusVanceImg from "@/assets/doctor-portrait.jpg";
import doctorPortraitImg from "@/assets/images/hero_doctor_transparent_1784026775876.jpg";
import drSarahJenkinsImg from "@/assets/images/dr_sarah_jenkins_1784023968333.jpg";
import userMehwishImg from "@/assets/images/testimonial_mehwish_woman_1784026093478.jpg";
import userElizabethImg from "@/assets/images/testimonial_marcus_man_suit_1784026110674.jpg";
import userEmilyImg from "@/assets/images/testimonial_amit_man_plaid_1784026126928.jpg";
import userDavidImg from "@/assets/images/testimonial_david_man_1784026074440.jpg";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#B8A678] origin-left z-[100]"
      />
      <Nav />
      <main className="w-full">
        <Hero />
        <Trust />
        <About />
        <Team />
        <Services />
        <Process />
        <Stats />
        <Testimonials />
        <FAQ />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export function Logo() {
  return (
    <a href="/" className="flex items-center gap-3 group">
      <img
        src={logoImg}
        alt="OrthoCare Logo"
        className="h-10 w-10 object-contain rounded-full border border-[#CDD2C9] bg-white p-0.5 transition-transform duration-300 group-hover:scale-110 shrink-0 shadow-sm"
        referrerPolicy="no-referrer"
      />
      <span className="font-display text-lg sm:text-xl font-bold text-[#2D3A1F] tracking-tight transition-colors duration-300 group-hover:text-[#B8A678]">
        OrthoCare
      </span>
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["home", "about", "services", "contact"];
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const links = [
    { href: "/#home", label: "Home" },
    { href: "/#about", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 w-full pointer-events-none transition-all duration-500 ease-out ${
        scrolled ? "pt-2.5 sm:pt-3" : "pt-4 sm:pt-6"
      }`}
    >
      <div className="container-page">
        <motion.header
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`relative w-full pointer-events-auto transition-all duration-500 ease-out border rounded-full backdrop-blur-md flex items-center justify-between ${
            scrolled
              ? "py-2 px-5 sm:px-6 md:px-8 bg-[#F4F1E8]/90 border-[#CDD2C9]/60 shadow-[0_12px_30px_-10px_rgba(45,58,31,0.08)]"
              : "py-3 px-6 sm:px-8 md:px-10 bg-[#F4F1E8]/95 border-[#CDD2C9] shadow-sm"
          }`}
        >
          {/* Logo on Left */}
          <div className="flex-1 flex justify-start">
            <Logo />
          </div>

          {/* Desktop Navigation in Center */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 justify-center">
            {links.map((l) => {
              const isHash = l.href.startsWith("/#") || l.href.startsWith("#");
              const hash = isHash
                ? l.href.includes("#")
                  ? l.href.split("#")[1]
                  : undefined
                : undefined;
              const to = isHash ? "/" : l.href;
              const isActive =
                activeSection === hash || (activeSection === "home" && hash === "home");
              return (
                <Link
                  key={l.href}
                  to={to}
                  hash={hash}
                  className={`relative text-sm font-semibold transition-colors py-1.5 font-sans group ${
                    isActive ? "text-[#B8A678]" : "text-[#2D3A1F] hover:text-[#B8A678]"
                  }`}
                >
                  {l.label}
                  {isActive && !shouldReduceMotion ? (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B8A678] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : (
                    <span
                      className={`absolute bottom-0 left-0 w-0 h-[2px] bg-[#B8A678] transition-all duration-300 group-hover:w-full rounded-full ${isActive ? "w-full" : ""}`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA / Mobile menu trigger on Right */}
          <div className="flex-1 flex justify-end items-center gap-3">
            <div className="hidden md:flex items-center">
              <motion.a
                href="#contact"
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : { scale: 1.02, y: -1, boxShadow: "0px 8px 20px rgba(45, 58, 31, 0.12)" }
                }
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                className="flex items-center gap-2 bg-[#2D3A1F] text-[#FFFFFF] font-semibold text-xs px-5 py-2.5 rounded-full transition-all border border-[#2D3A1F] hover:bg-[#B8A678] hover:border-[#B8A678] shadow-sm hover:shadow-md font-sans"
              >
                <HugeiconsIcon icon={Calendar01Icon} size={14} className="text-[#B8A678]" />
                Book Appointment
              </motion.a>
            </div>

            {/* Mobile menu trigger */}
            <button
              className="grid h-10 w-10 place-items-center rounded-full border border-[#CDD2C9] bg-[#E8E2D0] text-[#2D3A1F] md:hidden hover:border-[#B8A678] transition-colors focus:outline-none cursor-pointer"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? (
                <HugeiconsIcon icon={Cancel01Icon} size={16} />
              ) : (
                <HugeiconsIcon icon={Menu01Icon} size={16} />
              )}
            </button>
          </div>

          {/* Mobile Navigation Dropdown inside the header bounds so it remains absolute to it */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-full left-0 right-0 mt-3 bg-[#F4F1E8]/95 backdrop-blur-md border border-[#CDD2C9]/60 px-5 py-4 flex flex-col gap-3 md:hidden overflow-hidden shadow-xl rounded-[24px]"
              >
                {links.map((l, index) => {
                  const isHash = l.href.startsWith("/#") || l.href.startsWith("#");
                  const hash = isHash
                    ? l.href.includes("#")
                      ? l.href.split("#")[1]
                      : undefined
                    : undefined;
                  const to = isHash ? "/" : l.href;
                  return (
                    <motion.div
                      key={l.href}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={to}
                        hash={hash}
                        onClick={() => setOpen(false)}
                        className="block text-base font-semibold text-[#2D3A1F] hover:text-[#B8A678] transition-colors py-2.5 font-sans border-b border-[#CDD2C9]/40 last:border-0"
                      >
                        {l.label}
                      </Link>
                    </motion.div>
                  );
                })}
                <motion.a
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: links.length * 0.05 }}
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 bg-[#2D3A1F] text-[#FFFFFF] font-semibold text-sm py-3 rounded-full mt-2 hover:bg-[#B8A678] hover:scale-[1.01] active:scale-[0.99] transition-all shadow-md font-sans"
                >
                  <HugeiconsIcon icon={Calendar01Icon} size={16} className="text-[#B8A678]" />
                  Book Appointment
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      </div>
    </div>
  );
}

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: shouldReduceMotion ? 0 : 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 18,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative flex items-center min-h-screen lg:h-screen lg:min-h-[650px] lg:max-h-[900px] pt-44 pb-16 sm:pt-48 lg:pt-52 lg:pb-20 overflow-hidden bg-[#F4F1E8]"
    >
      <div className="container-page grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center w-full z-10">
        {/* Left Column: Text & CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center items-start"
        >
          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.1] text-[#2D3A1F] tracking-tight"
          >
            Move Without Pain.
            <br className="hidden sm:inline" /> Live With Confidence.
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#2D3A1F]/80 font-sans"
          >
            Your recovery starts with the right care. We provide advanced orthopedic treatments
            tailored to your needs, helping you overcome pain, restore movement, and regain
            confidence in every step.
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-row gap-3 w-full sm:w-auto sm:gap-4"
          >
            <motion.a
              href="#contact"
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { scale: 1.02, y: -2, boxShadow: "0px 8px 24px rgba(45, 58, 31, 0.12)" }
              }
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="btn-primary flex-1 sm:flex-initial text-center text-xs sm:text-sm px-3 sm:px-6 py-3 justify-center flex items-center gap-1.5 font-sans"
            >
              <HugeiconsIcon icon={Calendar01Icon} size={15} className="text-[#B8A678] shrink-0" />
              <span className="truncate">Book Appointment</span>
            </motion.a>
            <motion.a
              href="tel:+15551234567"
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { scale: 1.02, y: -2, boxShadow: "0px 8px 24px rgba(45, 58, 31, 0.08)" }
              }
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="btn-secondary flex-1 sm:flex-initial text-center text-xs sm:text-sm px-3 sm:px-6 py-3 justify-center flex items-center gap-1.5 font-sans"
            >
              <HugeiconsIcon icon={Call02Icon} size={15} className="text-[#B8A678] shrink-0" />
              <span className="sm:hidden truncate">Call</span>
              <span className="hidden sm:inline truncate">Call Now</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Column: Hero Image with strict viewport constraints */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 40, scale: 0.98 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          className="relative w-full flex items-center justify-center lg:justify-end h-[350px] sm:h-[450px] lg:h-[520px] xl:h-[580px] max-h-[48vh] lg:max-h-[62vh] overflow-hidden"
        >
          <img
            src={doctorPortraitImg}
            alt="Orthopedic Care Specialist"
            className="h-full w-auto max-h-full max-w-full object-contain pointer-events-none select-none transition-all duration-700 hover:scale-[1.02]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Trust() {
  const shouldReduceMotion = useReducedMotion();
  const items = [
    { icon: Award01Icon, title: "15+ Years of Experience" },
    { icon: UserGroupIcon, title: "5,000+ Patients Treated" },
    { icon: ClipboardListIcon, title: "Personalized Treatment Plans" },
    { icon: MicroscopeIcon, title: "Advanced Diagnostic Technology" },
    { icon: Calendar01Icon, title: "Same-Week Appointments" },
    { icon: StethoscopeIcon, title: "Surgical & Non-Surgical Care" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: shouldReduceMotion ? 0 : 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-20 md:py-28 overflow-hidden bg-[#F4F1E8] border-b border-[#CDD2C9]">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="text-xs uppercase tracking-[0.2em] text-[#B8A678] font-semibold">
            Trust & credentials
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#2D3A1F] sm:text-4xl">
            Care built on experience and expertise.
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map(({ icon, title }) => (
            <motion.div
              variants={itemVariants}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: 1.02,
                      y: -5,
                      borderColor: "#B8A678",
                      boxShadow: "0px 12px 30px rgba(45, 58, 31, 0.08)",
                    }
              }
              key={title}
              className="group flex items-center gap-4 bg-[#E8E2D0] border border-[#CDD2C9] rounded-3xl p-6 cursor-default transition-colors duration-300"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#2D3A1F]/10 text-[#2D3A1F] transition-all duration-300 border border-[#CDD2C9] group-hover:bg-[#2D3A1F] group-hover:text-white group-hover:scale-105">
                <HugeiconsIcon icon={icon} size={20} strokeWidth={1.8} />
              </span>
              <div className="font-semibold text-[#2D3A1F]/95 text-sm tracking-tight group-hover:text-[#B8A678] transition-colors duration-300">
                {title}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const shouldReduceMotion = useReducedMotion();

  const metrics = [
    {
      value: "15K",
      suffix: "+",
      title: "Patients Recovered",
      desc: "Trusted by thousands of active individuals across the country.",
    },
    {
      value: "35",
      suffix: "+",
      title: "Years of Expert Care",
      desc: "Curated treatment pathways under board-certified specialists.",
    },
    {
      value: "98",
      suffix: "%",
      title: "Satisfaction Score",
      desc: "Highly rated for compassionate care and successful recovery outcomes.",
    },
    {
      value: "24/7",
      suffix: "",
      title: "Patient Portal Access",
      desc: "Immediate connection with our orthopedic medical group at any time.",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-[#F4F1E8] overflow-hidden">
      <div className="container-page">
        {/* White Card Container wrapper */}
        <div className="bg-white rounded-[32px] border border-[#CDD2C9]/60 shadow-xl p-8 sm:p-12 md:p-16 lg:p-20">
          {/* Editorial Header Section */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 sm:gap-10 items-start mb-16 pb-12 border-b border-[#CDD2C9]/40">
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-xs uppercase tracking-[0.2em] text-[#B8A678] font-bold">
                Who We Are & How We Heal
              </div>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#2D3A1F] tracking-tight leading-[1.15]">
                The <span className="text-[#B8A678]">Story</span> Behind OrthoCare Specialist
                Medical Group
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:mt-8"
            >
              <p className="text-base text-[#2D3A1F]/70 leading-relaxed font-sans">
                OrthoCare empowers patients through practical, expert-led orthopedic pathways
                designed for real-world recovery. We are building a treatment platform where
                clinical excellence meets personal purpose, and every step leads to progress.
              </p>
            </motion.div>
          </div>

          {/* Body Section Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20 items-center">
            {/* Left Column: Landscape Image with Rounded Corners */}
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative w-full aspect-[4/3] rounded-[24px] border border-[#CDD2C9]/50 overflow-hidden bg-[#E8E2D0] shadow-md group"
            >
              <img
                src={drRobertChenImg}
                alt="Dr. Robert Chen, Chief Orthopedic Surgeon"
                className="absolute inset-0 w-full h-full object-cover object-[center_12%] group-hover:scale-[1.02] transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Optional subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 pointer-events-none" />
            </motion.div>

            {/* Right Column: Title + Metric Cards list */}
            <div className="flex flex-col">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2D3A1F] mb-8">
                What Makes Us Different
              </h3>

              {/* Stacked Metric Cards */}
              <div className="flex flex-col gap-4 sm:gap-5">
                {metrics.map((metric, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex flex-row items-center gap-5 sm:gap-6 p-5 sm:p-6 rounded-[20px] bg-[#E8E2D0]/25 border border-[#CDD2C9]/35 hover:bg-[#E8E2D0]/40 transition-all duration-300 shadow-sm hover:shadow-md cursor-default group"
                  >
                    {/* Big Bold Stat Number */}
                    <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#2D3A1F] tracking-tight shrink-0 w-24 text-left flex items-baseline select-none">
                      <span>{metric.value}</span>
                      {metric.suffix && (
                        <span className="text-[#B8A678] font-bold ml-0.5">{metric.suffix}</span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex flex-col">
                      <h4 className="font-display text-base font-bold text-[#2D3A1F]">
                        {metric.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#2D3A1F]/70 font-sans mt-0.5 leading-relaxed">
                        {metric.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom CTA Consultation Trigger */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 flex justify-center border-t border-[#CDD2C9]/40 pt-10"
          >
            <motion.a
              href="#contact"
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { scale: 1.02, y: -2, boxShadow: "0px 10px 25px rgba(45, 58, 31, 0.12)" }
              }
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="btn-primary"
            >
              <HugeiconsIcon icon={Calendar01Icon} size={16} className="text-[#B8A678]" />
              Schedule a Consultation
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  specialty: string;
  bio: string;
  experience: string;
  tags: string[];
  education: string[];
  certifications: string[];
}

function Team() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedSpecialist, setSelectedSpecialist] = useState<TeamMember | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(0);

  const team = [
    {
      id: "dr-robert-chen",
      name: "Dr. Robert Chen, MD",
      role: "Chief Orthopedic Surgeon",
      image: drRobertChenImg,
      specialty: "Robotic-Assisted Joint Replacement",
      bio: "With over 15 years of clinical excellence, Dr. Chen pioneered robotic knee and hip replacements, helping patients return to pain-free living.",
      experience: "15+ Years",
      tags: ["Joint Replacement", "Surgical Navigation"],
      education: [
        "Doctor of Medicine, Harvard Medical School",
        "Orthopedic Residency, Johns Hopkins Hospital",
        "Fellowship in Adult Reconstruction, Mayo Clinic",
      ],
      certifications: [
        "Board Certified, American Board of Orthopedic Surgery (ABOS)",
        "Active Fellow, American Academy of Orthopaedic Surgeons (AAOS)",
      ],
    },
    {
      id: "dr-amanda-ross",
      name: "Dr. Amanda Ross, MD",
      role: "Director of Sports Medicine",
      image: drAmandaRossImg,
      specialty: "Arthroscopic Shoulder & Ligament Repair",
      bio: "A former track athlete, Dr. Ross specializes in arthroscopic reconstructions, rotator cuff repair, and advanced cartilage restoration therapies.",
      experience: "12+ Years",
      tags: ["Sports Medicine", "Arthroscopy"],
      education: [
        "Doctor of Medicine & PhD in Biomechanics, Stanford University",
        "Sports Medicine Fellowship, Hospital for Special Surgery (HSS)",
      ],
      certifications: [
        "Board Certified, American Board of Orthopedic Surgery (ABOS)",
        "Certificate of Added Qualification in Sports Medicine",
      ],
    },
    {
      id: "dr-marcus-vance",
      name: "Dr. Marcus Vance, PT",
      role: "Chief of Physical Therapy",
      image: drMarcusVanceImg,
      specialty: "Post-Surgical Biomechanical Rehab",
      bio: "Dr. Vance designs biomechanically-driven recovery protocols to safely restore stability, alignment, and physical confidence.",
      experience: "10+ Years",
      tags: ["Rehabilitation", "Manual Therapy"],
      education: [
        "Doctor of Physical Therapy, University of Southern California (USC)",
        "Board Certified Orthopedic Clinical Specialist (OCS) Residency",
      ],
      certifications: [
        "Certified Orthopedic Manual Therapist (COMT)",
        "Titleist Performance Institute (TPI) Medical Practitioner",
      ],
    },
    {
      id: "dr-sarah-jenkins",
      name: "Dr. Sarah Jenkins, MD",
      role: "Chief of Spine Care",
      image: drSarahJenkinsImg,
      specialty: "Non-Surgical Decompression",
      bio: "Dr. Jenkins focuses on non-invasive spinal care pathways, chronic nerve decompression, and customized spinal orthotics.",
      experience: "14+ Years",
      tags: ["Spine Care", "Conservative Therapy"],
      education: [
        "Doctor of Medicine, Columbia University Vagelos College",
        "Spine Fellowship, Cleveland Clinic",
      ],
      certifications: [
        "Board Certified, American Board of Orthopedic Surgery (ABOS)",
        "Member, North American Spine Society (NASS)",
      ],
    },
  ];

  const nextMember = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % team.length);
  };

  const prevMember = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + team.length) % team.length);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="team" className="py-20 md:py-28 bg-[#F4F1E8] border-b border-[#CDD2C9]">
      <div className="container-page">
        {/* Screenshot style Header block */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#2D3A1F]" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#B8A678] font-bold">
              Our Team
            </span>
          </div>
          <h2 className="font-display text-4xl font-bold text-[#2D3A1F] tracking-tight sm:text-5xl">
            Meet the clinical specialists
          </h2>
          <p className="mt-4 text-base md:text-lg text-[#2D3A1F]/80 leading-relaxed max-w-2xl font-sans">
            Meet the talented medical individuals who drive our company's success with their
            dedication, expertise, and passion for movement.
          </p>
        </div>

        {/* Desktop View: Grid (hidden on mobile) */}
        <div className="hidden md:grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((doc, idx) => (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -6,
                      borderColor: "#B8A678",
                      boxShadow: "0px 15px 35px rgba(45, 58, 31, 0.1)",
                    }
              }
              key={doc.id}
              onClick={() => setSelectedSpecialist(doc)}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-[40px] bg-[#E8E2D0] border border-[#CDD2C9] cursor-pointer group shadow-sm transition-all duration-300"
            >
              {/* Main portrait image */}
              <img
                src={doc.image}
                alt={doc.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Subtle ambient shading to make floating card pop */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-80" />

              {/* Float Overlay badge on card */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-[#E8E2D0]/95 backdrop-blur-md rounded-[24px] p-4 sm:p-5 border border-[#CDD2C9] flex items-center justify-between transition-all duration-300 transform group-hover:translate-y-[-2px]">
                <div className="min-w-0 pr-3">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#2D3A1F] tracking-tight truncate group-hover:text-[#B8A678] transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-xs text-[#2D3A1F]/60 font-medium font-sans mt-0.5 truncate">
                    {doc.role}
                  </p>
                </div>

                {/* Circular action button */}
                <div className="w-10 h-10 rounded-full bg-[#E8E2D0] border border-[#CDD2C9] flex items-center justify-center text-[#2D3A1F] group-hover:bg-[#2D3A1F] group-hover:text-[#FFFFFF] transition-all duration-300 shrink-0">
                  <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View: Carousel Slider (hidden on desktop) */}
        <div className="block md:hidden relative max-w-[420px] xs:max-w-[450px] sm:max-w-[500px] w-full mx-auto">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[40px] bg-[#E8E2D0] border border-[#CDD2C9] shadow-md">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={activeIdx}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                onClick={() => setSelectedSpecialist(team[activeIdx])}
                className="absolute inset-0 w-full h-full cursor-pointer group"
              >
                {/* Main portrait image */}
                <img
                  src={team[activeIdx].image}
                  alt={team[activeIdx].name}
                  className="absolute inset-0 h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Subtle ambient shading to make floating card pop */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-80" />

                {/* Float Overlay badge on card */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#E8E2D0]/95 backdrop-blur-md rounded-[24px] p-4 border border-[#CDD2C9] flex items-center justify-between">
                  <div className="min-w-0 pr-3">
                    <h3 className="font-display text-base font-bold text-[#2D3A1F] tracking-tight truncate">
                      {team[activeIdx].name}
                    </h3>
                    <p className="text-xs text-[#2D3A1F]/60 font-medium font-sans mt-0.5 truncate">
                      {team[activeIdx].role}
                    </p>
                  </div>

                  {/* Circular action button */}
                  <div className="w-10 h-10 rounded-full bg-[#E8E2D0] border border-[#CDD2C9] flex items-center justify-center text-[#2D3A1F] shrink-0">
                    <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider controls below card */}
          <div className="mt-6 flex items-center justify-center gap-6">
            <button
              onClick={prevMember}
              aria-label="Previous Specialist"
              className="grid h-12 w-12 place-items-center rounded-full border border-[#CDD2C9] bg-[#E8E2D0] text-[#2D3A1F] hover:border-[#B8A678] hover:bg-[#F4F1E8] active:scale-95 transition-all shadow-sm cursor-pointer"
            >
              <span className="text-xl font-medium">←</span>
            </button>
            <div className="text-sm font-semibold text-[#2D3A1F]/80">
              {activeIdx + 1} / {team.length}
            </div>
            <button
              onClick={nextMember}
              aria-label="Next Specialist"
              className="grid h-12 w-12 place-items-center rounded-full border border-[#CDD2C9] bg-[#E8E2D0] text-[#2D3A1F] hover:border-[#B8A678] hover:bg-[#F4F1E8] active:scale-95 transition-all shadow-sm cursor-pointer"
            >
              <span className="text-xl font-medium">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Specialist Details Modal */}
      <AnimatePresence>
        {selectedSpecialist && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSpecialist(null)}
              className="absolute inset-0 bg-[#2D3A1F]/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#F4F1E8] w-full max-w-2xl rounded-[32px] border border-[#CDD2C9] overflow-hidden shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto text-[#2D3A1F]"
            >
              <button
                onClick={() => setSelectedSpecialist(null)}
                className="absolute top-4 right-4 z-20 h-10 w-10 grid place-items-center rounded-full bg-[#E8E2D0]/80 border border-[#CDD2C9] text-[#2D3A1F] hover:border-[#B8A678] transition-colors"
                aria-label="Close details"
              >
                ×
              </button>

              <div className="flex flex-col sm:flex-row gap-6 p-6 sm:p-8">
                <div className="w-full sm:w-[35%] h-[300px] xs:h-[340px] sm:h-auto min-h-[220px] relative rounded-2xl overflow-hidden border border-[#CDD2C9] shrink-0">
                  <img
                    src={selectedSpecialist.image}
                    alt={selectedSpecialist.name}
                    className="absolute inset-0 h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex-1">
                  <div className="inline-block bg-[#2D3A1F]/10 border border-[#2D3A1F]/20 text-[#2D3A1F] rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                    {selectedSpecialist.experience} Experience
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#2D3A1F] mt-2">
                    {selectedSpecialist.name}
                  </h3>
                  <div className="text-xs text-[#B8A678] font-bold mt-1">
                    {selectedSpecialist.role}
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-[#2D3A1F]/80 leading-relaxed font-sans">
                    {selectedSpecialist.bio}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 border-t border-[#CDD2C9] bg-[#E8E2D0]/40 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display font-bold text-sm text-[#2D3A1F] flex items-center gap-1.5 border-b border-[#CDD2C9] pb-2 mb-3">
                    <HugeiconsIcon icon={Award01Icon} size={16} className="text-[#B8A678]" />
                    Education & Fellowships
                  </h4>
                  <ul className="space-y-2">
                    {selectedSpecialist.education.map((item: string, i: number) => (
                      <li
                        key={i}
                        className="text-xs text-[#2D3A1F]/80 leading-normal flex items-start gap-1.5 font-sans"
                      >
                        <span className="text-[#B8A678] mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display font-bold text-sm text-[#2D3A1F] flex items-center gap-1.5 border-b border-[#CDD2C9] pb-2 mb-3">
                    <HugeiconsIcon icon={StethoscopeIcon} size={16} className="text-[#B8A678]" />
                    Surgical Specialties
                  </h4>
                  <ul className="space-y-2">
                    {selectedSpecialist.certifications.map((item: string, i: number) => (
                      <li
                        key={i}
                        className="text-xs text-[#2D3A1F]/80 leading-normal flex items-start gap-1.5 font-sans"
                      >
                        <span className="text-[#B8A678] mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F4F1E8] border-t border-[#CDD2C9] flex justify-end gap-3">
                <button
                  onClick={() => setSelectedSpecialist(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#2D3A1F] hover:text-[#B8A678] rounded-full transition-colors"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedSpecialist(null)}
                  className="btn-primary text-xs py-2 px-5"
                >
                  Book with {selectedSpecialist.name.split(",")[0]}
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Services() {
  const shouldReduceMotion = useReducedMotion();
  const services = [
    {
      icon: Bone01Icon,
      title: "Joint Replacement",
      desc: "Hip and knee replacement with modern implants and faster recovery pathways.",
    },
    {
      icon: ActivityIcon,
      title: "Fracture Care",
      desc: "Precise diagnosis and treatment for simple and complex bone fractures.",
    },
    {
      icon: HeartPulseIcon,
      title: "Sports Injury Treatment",
      desc: "Return-to-play care for athletes at every level and every stage.",
    },
    {
      icon: Shield01Icon,
      title: "Spine Care",
      desc: "Non-surgical and surgical solutions for neck and lower back pain.",
    },
    {
      icon: MicroscopeIcon,
      title: "Arthroscopy",
      desc: "Minimally invasive keyhole procedures for shoulder, knee and hip joints.",
    },
    {
      icon: StethoscopeIcon,
      title: "Pain Management",
      desc: "Targeted therapies designed to relieve pain and restore daily function.",
    },
    {
      icon: ClipboardListIcon,
      title: "Physical Rehabilitation",
      desc: "Guided rehab programs to rebuild strength, balance and confidence.",
    },
    {
      icon: Calendar01Icon,
      title: "Orthopedic Consultation",
      desc: "In-depth assessments with clear next steps and honest recommendations.",
    },
    {
      icon: UserGroupIcon,
      title: "Follow-Up Care",
      desc: "Ongoing check-ins so your progress stays on track long after treatment.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: shouldReduceMotion ? 0 : 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="services"
      className="bg-[#F4F1E8] py-20 md:py-28 overflow-hidden border-b border-[#CDD2C9]"
    >
      <div className="container-page">
        <div className="max-w-2xl text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-xs uppercase tracking-[0.2em] text-[#B8A678] font-semibold">
              Our services
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#2D3A1F] sm:text-4xl lg:text-5xl">
              Complete orthopedic care, tailored to you.
            </h2>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map(({ icon, title, desc }) => (
            <motion.article
              variants={itemVariants}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -6,
                      borderColor: "#B8A678",
                      boxShadow: "0px 12px 30px rgba(45, 58, 31, 0.08)",
                    }
              }
              key={title}
              className="group rounded-[32px] border border-[#CDD2C9] bg-[#E8E2D0] p-8 cursor-default transition-colors duration-300"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F4F1E8] text-[#B8A678] border border-[#CDD2C9] transition-all duration-300 group-hover:bg-[#2D3A1F] group-hover:text-white">
                <HugeiconsIcon icon={icon} size={20} strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-[#2D3A1F] group-hover:text-[#B8A678] transition-colors">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2D3A1F]/70 font-sans">{desc}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Process() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  const steps = [
    {
      n: "01",
      title: "Precise Diagnostic Consultation",
      desc: "We begin with a comprehensive clinical examination, movement analysis, and high-resolution imaging to pinpoint the exact source of pain.",
    },
    {
      n: "02",
      title: "Tailored Clinical Pathway",
      desc: "Your surgeon and physiotherapist develop a unified recovery plan custom-tailored to your physiological goals and daily lifestyle demands.",
    },
    {
      n: "03",
      title: "Advanced & Minimally Invasive Care",
      desc: "Whether using keyhole arthroscopy, non-surgical therapies, or robotic-assisted joint care, we utilize the gentlest effective approach.",
    },
    {
      n: "04",
      title: "Rehabilitation & Active Recovery",
      desc: "Our structured physical therapy and clinical follow-ups guarantee a safe, sustained return to full movement and confidence.",
    },
  ];

  return (
    <section
      id="process"
      className="py-20 md:py-28 overflow-hidden bg-[#F4F1E8] border-b border-[#CDD2C9]"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.8fr] gap-12 lg:gap-20">
          {/* Left Sticky Header */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="text-xs uppercase tracking-[0.2em] text-[#B8A678] font-semibold mb-3">
              The pathway
            </div>
            <h2 className="font-display text-4xl font-bold text-[#2D3A1F] tracking-tight sm:text-5xl leading-tight">
              Our clinical <br className="hidden lg:block" />
              methodology.
            </h2>
            <p className="mt-4 text-base text-[#2D3A1F]/80 leading-relaxed max-w-sm font-sans">
              We combine precise orthopedic diagnosis, cutting-edge therapies, and customized
              rehabilitation pathways to get you back to doing what you love safely.
            </p>
          </div>

          {/* Right Timeline Grid */}
          <div ref={containerRef} className="relative pl-6 sm:pl-8 space-y-12">
            {/* Background connecting line (fallback) */}
            <div className="absolute left-0 top-1 bottom-1 w-[2px] bg-[#CDD2C9]/60 z-0" />

            {/* Scroll-animated active connecting line */}
            {!shouldReduceMotion && (
              <motion.div
                style={{ scaleY }}
                className="absolute left-0 top-1 bottom-1 w-[2px] bg-[#B8A678] origin-top z-0"
              />
            )}

            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative group z-10"
              >
                {/* Timeline node dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#F4F1E8] border-2 border-[#CDD2C9] group-hover:scale-125 group-hover:bg-[#B8A678] group-hover:border-[#B8A678] transition-all duration-300 z-10" />

                <div className="flex gap-4 items-start">
                  <span className="font-display text-3xl font-bold text-[#B8A678]/40 select-none shrink-0 group-hover:text-[#B8A678] transition-colors duration-300">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2D3A1F] tracking-tight group-hover:text-[#B8A678] transition-colors">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#2D3A1F]/70 leading-relaxed max-w-xl font-sans">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function useCountUp(target: number, duration = 1500) {
  const shouldReduceMotion = useReducedMotion();
  const [val, setVal] = useState(shouldReduceMotion ? target : 0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    if (shouldReduceMotion) {
      setVal(target);
      return;
    }
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const step = (now: number) => {
              const p = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(Math.floor(target * eased));
              if (p < 1) requestAnimationFrame(step);
              else setVal(target);
            };
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [target, duration, shouldReduceMotion]);
  return { val, ref };
}

function StatItem({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { val, ref } = useCountUp(target);
  return (
    <div ref={ref} className="text-center md:text-left">
      <div className="font-display text-5xl font-bold text-[#2D3A1F] sm:text-6xl">
        {val.toLocaleString()}
        <span className="text-[#B8A678]">{suffix}</span>
      </div>
      <div className="mt-2 text-sm uppercase tracking-[0.15em] text-[#2D3A1F]/70 font-semibold font-sans">
        {label}
      </div>
    </div>
  );
}

function Stats() {
  return (
    <section className="py-20 md:py-28 bg-[#F4F1E8] border-b border-[#CDD2C9]">
      <div className="container-page">
        <div className="rounded-[32px] bg-[#E8E2D0] border border-[#CDD2C9] p-10 sm:p-14 lg:p-20">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <StatItem target={15} suffix="+" label="Years Experience" />
            <StatItem target={5000} suffix="+" label="Patients Treated" />
            <StatItem target={1000} suffix="+" label="Successful Procedures" />
            <StatItem target={98} suffix="%" label="Patient Satisfaction" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const shouldReduceMotion = useReducedMotion();
  const [startIndex, setStartIndex] = useState(0);

  const reviews = [
    {
      name: "Mehwish",
      img: userMehwishImg,
      text: "Following my knee arthroscopy with Dr. Chen, I'm back to running pain-free. The personalized care and guidance changed everything.",
    },
    {
      name: "Arthur Vance",
      img: userElizabethImg,
      text: "The team at OrthoCare is outstanding. Their spine treatment got me back on the golf course after years of chronic lower back stiffness.",
    },
    {
      name: "Samir Patel",
      img: userEmilyImg,
      text: "Dr. Chen's joint reconstruction was life-changing. From day one of consultation, I knew I was in the absolute best hands for my recovery.",
    },
    {
      name: "David Miller",
      img: userDavidImg,
      text: "As an active tennis player, tearing my rotator cuff was devastating. Dr. Chen's precise surgical repair and rehab plan saved my career.",
    },
  ];

  const nextTestimonial = () => {
    setStartIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevTestimonial = () => {
    setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const indices = [
    startIndex % reviews.length,
    (startIndex + 1) % reviews.length,
    (startIndex + 2) % reviews.length,
  ];

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 overflow-hidden bg-[#F4F1E8] border-b border-[#CDD2C9]"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="flex flex-col items-start max-w-lg">
            <h2 className="font-display text-4xl font-bold text-[#2D3A1F] sm:text-5xl leading-tight tracking-tight">
              What Our <br />
              Patients Say
            </h2>
            <p className="mt-5 text-base text-[#2D3A1F]/80 leading-relaxed font-sans">
              Nothing is more rewarding than helping our patients reclaim their active lives. We are
              dedicated to providing clear pathways, compassionate support, and advanced care that
              restores your long-term movement and vitality.
            </p>

            {/* Interactive Control Arrows */}
            <div className="mt-8 flex items-center gap-4">
              <motion.a
                href="#contact"
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : { scale: 1.02, y: -2, boxShadow: "0px 8px 24px rgba(45, 58, 31, 0.12)" }
                }
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                className="btn-primary inline-flex items-center gap-2"
              >
                Book Consultation
              </motion.a>
              <div className="flex gap-2">
                <button
                  onClick={prevTestimonial}
                  aria-label="Previous Testimonial"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[#CDD2C9] bg-[#E8E2D0] text-[#2D3A1F] hover:border-[#B8A678] hover:bg-[#F4F1E8] active:scale-95 transition-all shadow-sm"
                >
                  <span className="text-xl font-medium">←</span>
                </button>
                <button
                  onClick={nextTestimonial}
                  aria-label="Next Testimonial"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[#CDD2C9] bg-[#E8E2D0] text-[#2D3A1F] hover:border-[#B8A678] hover:bg-[#F4F1E8] active:scale-95 transition-all shadow-sm"
                >
                  <span className="text-xl font-medium">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Stacked layout with Framer Motion transitions */}
          <div className="relative flex flex-col gap-6 w-full max-w-lg mx-auto lg:mx-0 min-h-[460px] justify-center">
            <AnimatePresence mode="popLayout">
              {/* Card 1: Staggered Right */}
              <motion.div
                key={`card-0-${reviews[indices[0]].name}`}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 50, scale: 0.95 }}
                animate={
                  shouldReduceMotion ? { opacity: 0.75 } : { opacity: 0.75, x: 0, scale: 0.97 }
                }
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -50, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="ml-auto w-[90%] bg-[#E8E2D0] rounded-3xl p-5 shadow-md border border-[#CDD2C9] flex gap-4 items-start relative hover:opacity-100 transition-opacity"
              >
                <img
                  src={reviews[indices[0]].img}
                  alt={reviews[indices[0]].name}
                  className="w-12 h-12 rounded-full object-cover shrink-0 border border-[#CDD2C9] shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-sans font-semibold text-[#2D3A1F] text-sm sm:text-base leading-tight">
                    {reviews[indices[0]].name}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#2D3A1F]/70 leading-relaxed font-sans">
                    {reviews[indices[0]].text}
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Staggered Left + Featured Line (Active highlight) */}
              <motion.div
                key={`card-1-${reviews[indices[1]].name}`}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -50, scale: 0.95 }}
                animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1.0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 50, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.05 }}
                className="mr-auto w-[90%] bg-[#E8E2D0] rounded-3xl p-5 shadow-md border-l-4 border-l-[#2D3A1F] border-y border-r border-[#CDD2C9] flex gap-4 items-start relative hover:-translate-y-1 transition-transform"
              >
                <img
                  src={reviews[indices[1]].img}
                  alt={reviews[indices[1]].name}
                  className="w-12 h-12 rounded-full object-cover shrink-0 border border-[#CDD2C9] shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-sans font-semibold text-[#2D3A1F] text-sm sm:text-base leading-tight">
                    {reviews[indices[1]].name}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#2D3A1F]/85 leading-relaxed font-sans">
                    {reviews[indices[1]].text}
                  </p>
                </div>
              </motion.div>

              {/* Card 3: Staggered Right */}
              <motion.div
                key={`card-2-${reviews[indices[2]].name}`}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 50, scale: 0.95 }}
                animate={
                  shouldReduceMotion ? { opacity: 0.75 } : { opacity: 0.75, x: 0, scale: 0.97 }
                }
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -50, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.1 }}
                className="ml-auto w-[90%] bg-[#E8E2D0] rounded-3xl p-5 shadow-md border border-[#CDD2C9] flex gap-4 items-start relative hover:opacity-100 transition-opacity"
              >
                <img
                  src={reviews[indices[2]].img}
                  alt={reviews[indices[2]].name}
                  className="w-12 h-12 rounded-full object-cover shrink-0 border border-[#CDD2C9] shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-sans font-semibold text-[#2D3A1F] text-sm sm:text-base leading-tight">
                    {reviews[indices[2]].name}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#2D3A1F]/70 leading-relaxed font-sans">
                    {reviews[indices[2]].text}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "How does the clinical treatment pathway work?",
      a: "Our clinical pathway is an evidence-based roadmap designed for your specific recovery. It begins with comprehensive digital diagnosis, followed by custom-tailored therapy or surgery, and finishes with structured physical rehab, ensuring no stage of your recovery is overlooked.",
    },
    {
      q: "What support options are available for patients?",
      a: "We provide 24/7 continuous patient support through our digital patient portal, where you can securely message your orthopedic care team, log daily pain thresholds, view physical rehab video guides, and coordinate your upcoming appointments.",
    },
    {
      q: "What kind of data can I track with this platform?",
      a: "You can track a wide range of personal recovery metrics, including daily range of motion progress, physical therapy compliance, post-procedure recovery timelines, medication schedules, and clinical feedback from your specialized care team.",
    },
    {
      q: "How secure is my personal healthcare data?",
      a: "Your data privacy is our highest priority. All personal and medical data is fully encrypted end-to-end, stored on secure HIPAA-compliant cloud storage networks, and only accessible by explicitly authorized personnel on your care team.",
    },
    {
      q: "Can I coordinate this care with other specialist physicians?",
      a: "Yes. Our systems support automated medical records sharing and secure clinical communication. We can easily share diagnostic imaging, progress files, and surgical reports directly with your primary care physician or other medical specialists.",
    },
  ];

  return (
    <section
      id="faq"
      className="bg-[#F4F1E8] text-[#2D3A1F] py-20 md:py-28 overflow-hidden border-b border-[#CDD2C9]"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-start">
          {/* Left Column */}
          <div className="space-y-5 lg:sticky lg:top-32">
            <div className="inline-block px-3 py-1 text-xs uppercase tracking-widest text-[#B8A678] border border-[#CDD2C9] bg-[#E8E2D0]/80 rounded-full font-semibold">
              FAQs
            </div>
            <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl tracking-tight text-[#2D3A1F]">
              Frequently asked <br />
              <span className="text-[#B8A678]">questions</span>
            </h2>
            <p className="text-sm sm:text-base text-[#2D3A1F]/70 leading-relaxed max-w-md font-sans">
              Find clear, honest answers to common questions about appointments, insurance,
              recovery, and what to expect during your care journey.
            </p>
          </div>

          {/* Right Column: Interactive Accordion */}
          <div className="space-y-2">
            {faqs.map((faq, i) => {
              const isOpen = activeIndex === i;
              return (
                <div key={i} className="border-b border-[#CDD2C9] pb-4 transition-colors">
                  <button
                    onClick={() => setActiveIndex(isOpen ? null : i)}
                    className="w-full py-4 flex justify-between items-center text-left gap-4 group focus:outline-none"
                  >
                    <span className="font-sans font-medium text-base sm:text-lg text-[#2D3A1F] group-hover:text-[#B8A678] transition-colors pr-2">
                      {faq.q}
                    </span>
                    <motion.span
                      animate={shouldReduceMotion ? {} : { rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="text-[#B8A678] shrink-0 w-8 h-8 rounded-full border border-[#CDD2C9] bg-[#E8E2D0] flex items-center justify-center transition-colors group-hover:border-[#B8A678] group-hover:bg-[#F4F1E8]"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-3.5 h-3.5"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="py-2 text-sm text-[#2D3A1F]/75 leading-relaxed font-sans max-w-xl">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section className="py-20 md:py-28 bg-[#F4F1E8] border-b border-[#CDD2C9]">
      <div className="container-page">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-8 rounded-[32px] border border-[#CDD2C9] bg-[#E8E2D0] p-10 sm:p-14 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:p-20 shadow-xl overflow-hidden relative"
        >
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#2D3A1F] sm:text-4xl lg:text-5xl">
              Take the first step toward living without pain.
            </h2>
            <p className="mt-5 max-w-xl text-[#2D3A1F]/75 font-sans leading-relaxed">
              Don't let pain keep you from enjoying everyday life. Schedule your consultation today
              and receive expert orthopedic care focused on restoring your strength, mobility, and
              confidence.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col relative z-10">
            <motion.a
              href="#contact"
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { scale: 1.02, y: -2, boxShadow: "0px 8px 24px rgba(45, 58, 31, 0.12)" }
              }
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="btn-primary w-full"
            >
              <HugeiconsIcon icon={Calendar01Icon} size={16} className="text-[#B8A678]" />
              Book Appointment
            </motion.a>
            <motion.a
              href="tel:+15551234567"
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { scale: 1.02, y: -2, boxShadow: "0px 8px 24px rgba(45, 58, 31, 0.08)" }
              }
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="btn-secondary w-full"
            >
              <HugeiconsIcon icon={Call02Icon} size={16} className="text-[#B8A678]" />
              Call Our Office
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [status, setStatus] = useState<null | "ok">(null);
  return (
    <section id="contact" className="py-20 md:py-28 bg-[#F4F1E8]">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-xs uppercase tracking-[0.2em] text-[#B8A678] font-semibold">
            Contact
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#2D3A1F] sm:text-4xl lg:text-5xl">
            Book your appointment.
          </h2>
          <p className="mt-4 max-w-md text-[#2D3A1F]/70 font-sans">
            Reach out and our team will confirm your visit within one business day.
          </p>
          <div className="mt-8 space-y-5">
            {[
              {
                icon: Location01Icon,
                title: "Clinic Address",
                detail: "1420 Maple Grove Ave, Suite 200\nAustin, TX 78704",
              },
              { icon: Call02Icon, title: "Phone", detail: "(555) 123-4567" },
              { icon: Mail01Icon, title: "Email", detail: "care@orthocare.clinic" },
              {
                icon: Clock01Icon,
                title: "Office Hours",
                detail: "Mon–Fri  8:00 AM – 6:00 PM\nSat  9:00 AM – 1:00 PM",
              },
            ].map(({ icon: Icon, title, detail }, i) => (
              <motion.div
                key={title}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex gap-4 group"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#E8E2D0] border border-[#CDD2C9] text-[#B8A678] transition-all duration-300 group-hover:bg-[#2D3A1F] group-hover:text-white">
                  <HugeiconsIcon icon={Icon} size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#2D3A1F] font-display">{title}</div>
                  <div className="whitespace-pre-line text-sm text-[#2D3A1F]/70 font-sans mt-1">
                    {detail}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#CDD2C9]">
            <iframe
              title="Clinic location map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-97.7631%2C30.2472%2C-97.7331%2C30.2672&layer=mapnik"
              className="h-64 w-full opacity-90"
              loading="lazy"
            />
          </div>
        </motion.div>

        <motion.form
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          onSubmit={(e) => {
            e.preventDefault();
            setStatus("ok");
          }}
          className="bg-[#E8E2D0] border border-[#CDD2C9] rounded-[24px] p-8 space-y-5 h-fit shadow-xl"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full Name" name="name" required />
            <Field label="Phone" name="phone" type="tel" required />
          </div>
          <Field label="Email" name="email" type="email" required />
          <div>
            <label className="mb-2 block text-sm font-medium text-[#2D3A1F]/90 font-sans">
              Reason for visit
            </label>
            <select className="h-12 w-full rounded-2xl border border-[#CDD2C9] bg-[#F4F1E8] px-4 text-sm text-[#2D3A1F] outline-none focus:border-[#B8A678] transition-colors">
              <option>Joint pain</option>
              <option>Sports injury</option>
              <option>Second opinion</option>
              <option>Surgical consultation</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[#2D3A1F]/90 font-sans">
              Tell us how we can help
            </label>
            <textarea
              rows={4}
              className="w-full resize-none rounded-2xl border border-[#CDD2C9] bg-[#F4F1E8] p-4 text-sm text-[#2D3A1F] outline-none focus:border-[#B8A678] transition-colors"
              placeholder="Briefly describe your symptoms or goals."
            />
          </div>
          <motion.button
            whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            type="submit"
            className="btn-primary w-full"
          >
            <HugeiconsIcon icon={Calendar01Icon} size={16} />
            Request appointment
          </motion.button>
          {status === "ok" && (
            <div className="flex items-center gap-2 rounded-xl bg-[#F4F1E8] border border-[#CDD2C9] p-3 text-sm text-[#2D3A1F]">
              <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} className="text-[#B8A678]" />
              Thanks — we'll reach out within one business day.
            </div>
          )}
          <p className="text-xs text-[#2D3A1F]/60 font-sans">
            Your information stays private and is used only to schedule your visit.
          </p>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-[#2D3A1F]/90 font-sans">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="h-12 w-full rounded-2xl border border-[#CDD2C9] bg-[#F4F1E8] px-4 text-sm text-[#2D3A1F] outline-none focus:border-[#B8A678] transition-colors"
      />
    </div>
  );
}

export function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const [subscribed, setSubscribed] = useState(false);
  const socialIcons = [
    { icon: Facebook01Icon, href: "#", label: "Facebook" },
    { icon: InstagramIcon, href: "#", label: "Instagram" },
    { icon: Linkedin01Icon, href: "#", label: "LinkedIn" },
    { icon: Mail01Icon, href: "#", label: "Email" },
    { icon: Call02Icon, href: "tel:+15551234567", label: "Phone" },
  ];

  return (
    <footer className="bg-[#E8E2D0] text-[#2D3A1F]/80 border-t border-[#CDD2C9] font-sans">
      <div className="container-page py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1.6fr]">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2">
              <img
                src={logoImg}
                alt="OrthoCare Logo"
                className="h-9 w-9 object-contain rounded-full border border-[#CDD2C9] bg-white p-0.5"
                referrerPolicy="no-referrer"
              />
              <span className="font-display text-xl font-bold text-[#2D3A1F] tracking-tight">
                OrthoCare
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm text-[#2D3A1F]/70 leading-relaxed font-sans">
              Helping you move better with advanced, compassionate orthopedic care built entirely
              around your active lifestyle and recovery goals.
            </p>
          </div>

          {/* Quick Links Column */}
          <FooterCol
            title="Quick Links"
            items={[
              { label: "Home", href: "/#home" },
              { label: "About", href: "/#about" },
              { label: "Services", href: "/#services" },
              { label: "Contact Us", href: "/#contact" },
            ]}
          />

          {/* Treatments Column */}
          <FooterCol
            title="Care & Treatments"
            items={[
              { label: "Joint Replacement", href: "#services" },
              { label: "Sports Injuries", href: "#services" },
              { label: "Spine Care", href: "#services" },
              { label: "Physical Rehab", href: "#services" },
            ]}
          />

          {/* Social & Newsletter Column exactly matching UI image */}
          <div className="space-y-6">
            {/* Circular Social Buttons with dark icons inside solid background */}
            <div>
              <div className="font-display text-xs uppercase tracking-[0.15em] text-[#B8A678] font-semibold mb-3">
                Connect With Us
              </div>
              <div className="flex flex-wrap gap-2.5">
                {socialIcons.map((item, i) => (
                  <motion.a
                    key={i}
                    href={item.href}
                    aria-label={item.label}
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : {
                            scale: 1.12,
                            y: -4,
                            backgroundColor: "#2D3A1F",
                            color: "#FFFFFF",
                            boxShadow: "0px 8px 20px rgba(45, 58, 31, 0.15)",
                          }
                    }
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="grid h-10 w-10 place-items-center rounded-full bg-[#F4F1E8] border border-[#CDD2C9] text-[#2D3A1F] transition-all shadow-md cursor-pointer"
                  >
                    <HugeiconsIcon icon={item.icon} size={18} strokeWidth={2} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Premium Newsletter Box matching UI image */}
            <div className="space-y-3">
              <div className="text-sm font-bold text-[#2D3A1F] font-display">
                Subscribe to the OrthoCare Newsletter
              </div>
              {subscribed ? (
                <div className="bg-[#F4F1E8] border border-[#CDD2C9] rounded-2xl p-4 text-xs font-semibold text-[#B8A678] flex items-center gap-2">
                  <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} />
                  Successfully subscribed to updates!
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubscribed(true);
                  }}
                  className="bg-[#F4F1E8] rounded-full flex items-center p-1.5 shadow-lg border border-[#CDD2C9] focus-within:border-[#B8A678] max-w-md w-full"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="bg-transparent text-[#2D3A1F] px-4 text-xs md:text-sm outline-none flex-1 border-none placeholder:text-[#2D3A1F]/40 font-sans"
                  />
                  <motion.button
                    whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                    type="submit"
                    className="bg-[#2D3A1F] text-[#FFFFFF] rounded-full px-6 py-2 text-xs font-semibold hover:bg-[#2D3A1F]/90 transition-colors shadow-md font-sans shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </motion.button>
                </form>
              )}
              <div className="text-[10px] text-[#2D3A1F]/50 max-w-sm">
                By submitting, you acknowledge OrthoCare's Privacy Policy. You may opt out at any
                time.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & legal links matching UI image */}
        <div className="mt-16 pt-8 border-t border-[#CDD2C9] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-[#2D3A1F]/50">
          <div>
            © {new Date().getFullYear()} OrthoCare Inc. All rights reserved. Helping you move
            better.
          </div>
          <div className="flex flex-wrap gap-6 text-[#2D3A1F]/70">
            {["Privacy Preferences", "Legal", "Privacy Policy", "Sitemap"].map((label) => (
              <motion.a
                key={label}
                href="#"
                whileHover={shouldReduceMotion ? {} : { y: -1, color: "#B8A678" }}
                className="transition-colors cursor-pointer"
              >
                {label}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <div>
      <div className="font-display text-sm font-bold text-[#2D3A1F] tracking-wider mb-4">
        {title}
      </div>
      <ul className="space-y-3 text-sm">
        {items.map((i) => (
          <li key={i.label}>
            <motion.a
              href={i.href}
              whileHover={shouldReduceMotion ? {} : { x: 4, color: "#B8A678" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="inline-block text-[#2D3A1F]/70 transition-colors text-sm font-sans cursor-pointer"
            >
              {i.label}
            </motion.a>
          </li>
        ))}
      </ul>
    </div>
  );
}
