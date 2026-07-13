import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
} from "@hugeicons/core-free-icons";
import heroImg from "@/assets/images/hero_clinic_1783949451406.jpg";
import doctorImg from "@/assets/doctor-portrait.jpg";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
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
    <a href="/" className="flex items-center gap-2 group">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[15deg]">
        <HugeiconsIcon icon={Bone01Icon} size={16} strokeWidth={2} />
      </span>
      <span className="font-display text-xl font-semibold text-white tracking-tight transition-colors duration-300 group-hover:text-accent">
        OrthoCare
      </span>
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#home", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 15, delay: 0.1 }}
      className={`fixed left-0 right-0 z-50 mx-auto transition-all duration-300 px-4 ${
        scrolled ? "top-3 w-full max-w-4xl" : "top-4 w-full max-w-5xl"
      }`}
    >
      <div
        className={`w-full bg-primary/95 backdrop-blur-lg border border-white/10 rounded-full px-4 py-2 md:px-6 md:py-2.5 shadow-xl transition-all duration-300 flex items-center justify-between ${
          scrolled ? "shadow-primary/20 border-white/20" : "shadow-primary/5"
        }`}
      >
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l, index) => (
            <a
              key={l.href}
              href={l.href}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative rounded-full px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {hoveredIndex === index && (
                <motion.span
                  layoutId="nav-hover-pill"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 bg-accent text-primary hover:bg-accent/90 transition-all font-semibold text-xs px-5 py-2.5 rounded-full shadow-md shadow-accent/20"
          >
            <HugeiconsIcon icon={Calendar01Icon} size={14} />
            Book Appointment
          </motion.a>
        </div>

        {/* Mobile menu trigger */}
        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white md:hidden hover:bg-white/10 transition-colors"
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

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 mt-2 mx-4 bg-primary/95 backdrop-blur-lg border border-white/10 rounded-3xl p-4 shadow-xl flex flex-col gap-2 md:hidden"
          >
            {links.map((l, index) => (
              <motion.a
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 text-base font-medium text-white/95 hover:bg-white/10 hover:text-white transition-colors"
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * 0.05 }}
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 bg-accent text-primary font-semibold text-sm py-3 rounded-full mt-2 hover:bg-accent/90 transition-colors shadow-md shadow-accent/10"
            >
              <HugeiconsIcon icon={Calendar01Icon} size={16} />
              Book Appointment
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center min-h-[600px] lg:min-h-[calc(100vh-5rem)] overflow-hidden pt-36 pb-16 lg:pt-40 lg:pb-24"
    >
      <div className="container-page grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-16 items-center w-full">
        {/* Left Column: Text & CTAs */}
        <div className="animate-fade-up flex flex-col justify-center">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal leading-[1.1] text-primary tracking-tight">
            Move Without Pain.
            <br className="hidden sm:inline" /> Live With Confidence.
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-primary/70">
            Your recovery starts with the right care. We provide advanced orthopedic treatments
            tailored to your needs, helping you overcome pain, restore movement, and regain
            confidence in every step.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              <HugeiconsIcon icon={Calendar01Icon} size={16} />
              Book Appointment
            </a>
            <a href="tel:+15551234567" className="btn-secondary">
              <HugeiconsIcon icon={Call02Icon} size={16} />
              Call Now
            </a>
          </div>
        </div>

        {/* Right Column: Hero Image with overlays */}
        <div className="relative animate-fade-up w-full flex justify-center lg:justify-end">
          <motion.div
            animate={{
              borderRadius: [
                "42% 58% 70% 30% / 45% 45% 55% 55%",
                "70% 30% 52% 48% / 60% 40% 60% 40%",
                "50% 50% 30% 70% / 50% 60% 40% 50%",
                "42% 58% 70% 30% / 45% 45% 55% 55%",
              ],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="relative w-full max-w-full lg:max-w-none overflow-hidden border border-border shadow-[0_40px_80px_-40px_rgba(45,58,31,0.35)]"
          >
            <img
              src={heroImg}
              alt="Calm, sunlit orthopedic clinic interior"
              width={1920}
              height={1280}
              className="h-[320px] sm:h-[400px] md:h-[450px] lg:h-[480px] xl:h-[580px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/25 via-transparent to-transparent" />
          </motion.div>

          {/* Trust Badge overlay */}
          <div className="absolute -bottom-4 -left-4 hidden sm:flex w-56 rounded-2xl border border-border bg-background p-4 shadow-xl">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/20 text-primary shrink-0">
                <HugeiconsIcon icon={HeartPulseIcon} size={18} />
              </span>
              <div>
                <div className="font-display text-xl font-semibold text-primary">98%</div>
                <div className="text-[10px] leading-tight text-primary/70">
                  Patient satisfaction
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust() {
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
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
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
    <section className="py-20 md:py-28 overflow-hidden">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
            Trust & credentials
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold text-primary sm:text-4xl">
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
              whileHover={{
                scale: 1.02,
                boxShadow:
                  "0 20px 25px -5px rgba(45, 58, 31, 0.05), 0 8px 10px -6px rgba(45, 58, 31, 0.05)",
              }}
              key={title}
              className="card-soft card-hover flex items-center gap-4 border border-primary/5 cursor-default"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-primary/10">
                <HugeiconsIcon icon={icon} size={20} strokeWidth={1.8} />
              </span>
              <div className="font-semibold text-primary/90 text-sm tracking-tight">{title}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const bentoVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="about" className="py-20 md:py-28 bg-[#FAFAFB]">
      <div className="container-page">
        {/* Header Block exactly as in UI image */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
            Why Choose us
          </div>
          <h2 className="mt-3 font-display text-4xl font-semibold text-primary tracking-tight sm:text-5xl">
            Expert team, personalized care.
          </h2>
          <p className="mt-4 text-base md:text-lg text-primary/70 leading-relaxed max-w-2xl">
            Our specialized orthopedic group, proven therapeutic pathways, and compassionate support
            are designed to help you regain full movement and live without pain.
          </p>
        </div>

        {/* Bento Grid layout matching the UI image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-max">
          {/* Card 1: Deep Primary Green Card (95%) */}
          <motion.div
            variants={bentoVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-[#2D3A1F] text-[#F4F1E8] p-8 rounded-[32px] flex flex-col justify-between min-h-[220px] shadow-xl shadow-[#2D3A1F]/10 cursor-default"
          >
            <span className="font-display text-6xl font-semibold tracking-tight text-white">
              95%
            </span>
            <div>
              <div className="h-px w-full bg-white/20 my-4" />
              <div className="text-sm font-medium tracking-wide text-[rgba(244,241,232,0.9)]">
                Patient Satisfaction Score
              </div>
            </div>
          </motion.div>

          {/* Card 2: Warm Sand/Cream (120+) */}
          <motion.div
            variants={bentoVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-[#F5F3EC] text-[#2D3A1F] p-8 rounded-[32px] flex flex-col justify-between min-h-[220px] border border-[#2D3A1F]/5 cursor-default"
          >
            <span className="font-display text-6xl font-semibold tracking-tight text-[#2D3A1F]">
              120+
            </span>
            <div>
              <div className="h-px w-full bg-[#2D3A1F]/10 my-4" />
              <div className="text-sm font-semibold tracking-wide text-[#2D3A1F]/70">
                Successful Annual Procedures
              </div>
            </div>
          </motion.div>

          {/* Card 6: Vertical Doctor Portrait (spanning vertical grid space in right column) */}
          <motion.div
            variants={bentoVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:row-span-2 relative overflow-hidden rounded-[32px] border border-border/30 shadow-lg min-h-[440px] md:min-h-full"
          >
            <img
              src={doctorImg}
              alt="Dr. Robert Chen, Chief Orthopedic Specialist"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D3A1F]/90 via-[#2D3A1F]/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-primary/80 backdrop-blur-md p-5 shadow-xl text-white">
              <div className="flex items-center gap-2">
                <HugeiconsIcon icon={Shield01Icon} size={16} className="text-accent" />
                <span className="text-sm font-semibold tracking-tight">
                  Board Certified Surgeon
                </span>
              </div>
              <div className="mt-1.5 text-xs text-white/85">
                American Board of Orthopedic Surgery
              </div>
            </div>
          </motion.div>

          {/* Card 4: Horizontal Large Text Quote */}
          <motion.div
            variants={bentoVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="md:col-span-2 bg-white text-primary p-8 md:p-10 rounded-[32px] flex flex-col justify-between border border-border/40 shadow-sm cursor-default"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-accent mb-4">
                Building Lasting Recovery
              </div>
              <blockquote className="text-lg md:text-xl font-display font-medium leading-relaxed text-primary/90 italic">
                "Your recovery is our absolute mission. We don't just treat orthopedic symptoms; we
                focus on rebuilding your physical confidence and restoring your long-term vitality."
              </blockquote>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <span className="h-0.5 w-8 bg-accent" />
              <div className="text-sm font-bold text-primary">
                Dr. Robert Chen, MD — Chief Surgeon
              </div>
            </div>
          </motion.div>

          {/* Card 3: Warm Sand/Cream (24/7 Support) */}
          <motion.div
            variants={bentoVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-[#F5F3EC] text-[#2D3A1F] p-8 rounded-[32px] flex flex-col justify-between min-h-[220px] border border-[#2D3A1F]/5 cursor-default"
          >
            <span className="font-display text-6xl font-semibold tracking-tight text-[#B8A678]">
              24/7
            </span>
            <div>
              <div className="h-px w-full bg-[#B8A678]/20 my-4" />
              <div className="text-sm font-semibold tracking-wide text-[#2D3A1F]/70">
                Continuous Patient Care Portal
              </div>
            </div>
          </motion.div>

          {/* Card 5: Solid Sand Gold (50%) */}
          <motion.div
            variants={bentoVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-[#B8A678] text-[#2D3A1F] p-8 rounded-[32px] flex flex-col justify-between min-h-[220px] cursor-default"
          >
            <span className="font-display text-6xl font-semibold tracking-tight text-[#2D3A1F]">
              50%
            </span>
            <div>
              <div className="h-px w-full bg-[#2D3A1F]/20 my-4" />
              <div className="text-sm font-semibold tracking-wide text-[#2D3A1F]/90">
                Faster Recovery with Keyhole Techniques
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  const team = [
    {
      id: "dr-robert-chen",
      name: "Dr. Robert Chen, MD",
      role: "Chief Orthopedic Surgeon & Founder",
      image: doctorImg,
      specialty: "Robotic-Assisted Joint Replacement",
      bio: "With over 15 years of clinical excellence, Dr. Chen pioneered robotic knee and hip replacements, helping patients return to pain-free living.",
      experience: "15+ Years",
      tags: ["Joint Replacement", "Surgical Navigation"],
    },
    {
      id: "dr-amanda-ross",
      name: "Dr. Amanda Ross, MD, PhD",
      role: "Director of Sports Medicine",
      image:
        "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=600&h=750&q=80",
      specialty: "Arthroscopic Shoulder & Ligament Repair",
      bio: "A former track athlete, Dr. Ross specializes in arthroscopic reconstructions, rotator cuff repair, and advanced cartilage restoration therapies.",
      experience: "12+ Years",
      tags: ["Sports Medicine", "Arthroscopy"],
    },
    {
      id: "dr-marcus-vance",
      name: "Dr. Marcus Vance, PT, DPT",
      role: "Chief of Physical Therapy",
      image:
        "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&h=750&q=80",
      specialty: "Post-Surgical Biomechanical Rehabilitation",
      bio: "Dr. Vance designs biomechanically-driven recovery protocols to safely restore stability, alignment, and physical confidence.",
      experience: "10+ Years",
      tags: ["Rehabilitation", "Manual Therapy"],
    },
    {
      id: "dr-sarah-jenkins",
      name: "Dr. Sarah Jenkins, MD",
      role: "Chief of Spine & Conservative Care",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&h=750&q=80",
      specialty: "Non-Surgical Decompression & Scoliosis Care",
      bio: "Dr. Jenkins focuses on non-invasive spinal care pathways, chronic nerve decompression, and customized spinal orthotics.",
      experience: "14+ Years",
      tags: ["Spine Care", "Conservative Therapy"],
    },
  ];

  return (
    <section id="team" className="py-20 md:py-28 bg-[#FAF9F5]">
      <div className="container-page">
        <div className="max-w-3xl mb-16">
          <div className="text-xs uppercase tracking-[0.2em] text-[#B8A678] font-semibold">
            Our Medical Team
          </div>
          <h2 className="mt-3 font-display text-4xl font-semibold text-primary tracking-tight sm:text-5xl">
            Meet our orthopedic specialists.
          </h2>
          <p className="mt-4 text-base md:text-lg text-primary/70 leading-relaxed max-w-2xl">
            Our board-certified surgeons and clinicians are leaders in robotic joint reconstruction,
            sports medicine, spine therapy, and advanced muscular recovery.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((doc, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              key={doc.id}
              className="bg-white rounded-[32px] overflow-hidden border border-border/30 shadow-[0_15px_30px_-10px_rgba(45,58,31,0.06)] hover:shadow-[0_25px_40px_-15px_rgba(45,58,31,0.12)] transition-all duration-300 flex flex-col group h-full"
            >
              {/* Photo */}
              <div className="relative h-[280px] w-full overflow-hidden shrink-0">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Exp overlay tag */}
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm border border-border/20 rounded-full px-3 py-1 text-[10px] font-bold text-primary shadow-sm">
                  {doc.experience}
                </div>
              </div>

              {/* Info content */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-display text-xl font-semibold text-primary tracking-tight">
                    {doc.name}
                  </h3>
                  <div className="text-xs text-[#B8A678] font-semibold tracking-wide mt-1">
                    {doc.role}
                  </div>

                  {/* Specialty focus banner */}
                  <div className="mt-3 text-xs font-semibold text-primary bg-surface border border-border/20 rounded-lg p-2 leading-snug">
                    Focus: {doc.specialty}
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-primary/70 leading-relaxed font-sans line-clamp-4">
                    {doc.bio}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/20 flex flex-wrap gap-1.5">
                  {doc.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-surface text-primary/70 border border-border/10 rounded-full px-2.5 py-1 text-[10px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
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
    hidden: { y: 30, opacity: 0 },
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
    <section id="services" className="bg-surface py-20 md:py-28 overflow-hidden">
      <div className="container-page">
        <div className="max-w-2xl text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
              Our services
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-primary sm:text-4xl lg:text-5xl">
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
              whileHover={{
                y: -6,
                boxShadow:
                  "0 20px 25px -5px rgba(45, 58, 31, 0.04), 0 8px 10px -6px rgba(45, 58, 31, 0.04)",
              }}
              key={title}
              className="card-hover group rounded-3xl border border-border bg-background p-8 cursor-default"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface text-primary transition-all duration-300 group-hover:bg-accent/20 group-hover:text-primary">
                <HugeiconsIcon icon={icon} size={20} strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-primary group-hover:text-primary transition-colors">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-primary/70">{desc}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Process() {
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
    <section id="process" className="py-20 md:py-28 overflow-hidden bg-[#FAF9F5]">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.8fr] gap-12 lg:gap-20">
          {/* Left Sticky Header */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="text-xs uppercase tracking-[0.2em] text-[#B8A678] font-semibold mb-3">
              The pathway
            </div>
            <h2 className="font-display text-4xl font-semibold text-primary tracking-tight sm:text-5xl leading-tight">
              Our clinical <br className="hidden lg:block" />
              methodology.
            </h2>
            <p className="mt-4 text-base text-primary/70 leading-relaxed max-w-sm">
              We combine precise orthopedic diagnosis, cutting-edge therapies, and customized
              rehabilitation pathways to get you back to doing what you love safely.
            </p>
          </div>

          {/* Right Timeline Grid */}
          <div className="relative pl-6 sm:pl-8 border-l border-[#B8A678]/30 space-y-12">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative group"
              >
                {/* Timeline node dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-[#B8A678] group-hover:scale-125 group-hover:bg-[#B8A678] transition-all duration-300 z-10" />

                <div className="flex gap-4 items-start">
                  <span className="font-display text-3xl font-semibold text-[#B8A678]/40 select-none shrink-0 group-hover:text-[#B8A678] transition-colors duration-300">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-primary tracking-tight transition-colors">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-primary/70 leading-relaxed max-w-xl">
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
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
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
  }, [target, duration]);
  return { val, ref };
}

function StatItem({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { val, ref } = useCountUp(target);
  return (
    <div ref={ref} className="text-center md:text-left">
      <div className="font-display text-5xl font-semibold text-background sm:text-6xl">
        {val.toLocaleString()}
        <span className="text-accent">{suffix}</span>
      </div>
      <div className="mt-2 text-sm uppercase tracking-[0.15em] text-background/70">{label}</div>
    </div>
  );
}

function Stats() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <div className="rounded-[32px] bg-primary p-10 sm:p-14 lg:p-20">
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

function ScribbleDoodle() {
  return (
    <svg
      width="120"
      height="60"
      viewBox="0 0 120 60"
      fill="none"
      className="text-[#B8A678] opacity-90"
    >
      {/* Hand-drawn winding wave trail leading to star */}
      <path
        d="M10 42 C 25 20, 38 48, 55 24 C 65 10, 72 32, 85 18 C 92 11, 95 18, 98 12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tiny arrow head pointing to the star */}
      <path
        d="M93 11 L 99 12 L 97 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Decorative Hand-drawn style star */}
      <g transform="translate(100, 4) scale(0.85)">
        <polygon points="12,2 15,9 22,10 17,15 19,22 12,18 5,22 7,15 2,10 9,9" fill="#B8A678" />
      </g>
    </svg>
  );
}

function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);

  const reviews = [
    {
      name: "Mehwish",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
      text: "Following my knee arthroscopy with Dr. Chen, I'm back to running pain-free. The personalized care and guidance changed everything.",
    },
    {
      name: "Elizabeth Jeff",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80",
      text: "The team at OrthoCare is outstanding. Their spine treatment got me back on the golf course after years of chronic lower back stiffness.",
    },
    {
      name: "Emily Thomas",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
      text: "Dr. Chen's joint replacement procedure was life-changing. From day one of consultation, I knew I was in the absolute best hands.",
    },
    {
      name: "Marcus Vance",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
      text: "As an active tennis player, tearing my rotator cuff was devastating. Dr. Chen's precise surgical repair and rehab plan saved my career.",
    },
    {
      name: "Sarah Jenkins",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      text: "I was hesitant about hip replacement, but the minimally invasive technique used here had me walking without aids in just a few weeks.",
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
    <section id="testimonials" className="py-20 md:py-28 overflow-hidden bg-background">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="flex flex-col items-start max-w-lg">
            <div className="mb-3">
              <ScribbleDoodle />
            </div>
            <h2 className="font-display text-4xl font-semibold text-primary sm:text-5xl leading-tight tracking-tight">
              What Our <br />
              Patients Say
            </h2>
            <p className="mt-5 text-base text-primary/70 leading-relaxed font-sans">
              Nothing is more rewarding than helping our patients reclaim their active lives. We are
              dedicated to providing clear pathways, compassionate support, and advanced care that
              restores your long-term movement and vitality.
            </p>

            {/* Interactive Control Arrows */}
            <div className="mt-8 flex items-center gap-4">
              <a href="#contact" className="btn-primary inline-flex items-center gap-2">
                Book Consultation
              </a>
              <div className="flex gap-2">
                <button
                  onClick={prevTestimonial}
                  aria-label="Previous Testimonial"
                  className="grid h-12 w-12 place-items-center rounded-full border border-border bg-background text-[#2D3A1F] hover:bg-primary/5 active:scale-95 transition-all shadow-sm"
                >
                  <span className="text-xl font-medium">←</span>
                </button>
                <button
                  onClick={nextTestimonial}
                  aria-label="Next Testimonial"
                  className="grid h-12 w-12 place-items-center rounded-full border border-border bg-background text-[#2D3A1F] hover:bg-primary/5 active:scale-95 transition-all shadow-sm"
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
                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                animate={{ opacity: 0.75, x: 0, scale: 0.97 }}
                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="ml-auto w-[90%] bg-white rounded-3xl p-5 shadow-[0_10px_20px_-8px_rgba(45,58,31,0.05)] border border-border/30 flex gap-4 items-start relative hover:opacity-100 transition-opacity"
              >
                <img
                  src={reviews[indices[0]].img}
                  alt={reviews[indices[0]].name}
                  className="w-12 h-12 rounded-full object-cover shrink-0 border border-border/50 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-sans font-semibold text-primary text-sm sm:text-base leading-tight">
                    {reviews[indices[0]].name}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-primary/70 leading-relaxed font-sans">
                    {reviews[indices[0]].text}
                  </p>
                </div>
                <span className="text-3xl text-[#B8A678]/30 font-serif leading-none absolute top-4 right-5 select-none">
                  ”
                </span>
              </motion.div>

              {/* Card 2: Staggered Left + Featured Line (Active highlight) */}
              <motion.div
                key={`card-1-${reviews[indices[1]].name}`}
                initial={{ opacity: 0, x: -50, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1.0 }}
                exit={{ opacity: 0, x: 50, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.05 }}
                className="mr-auto w-[90%] bg-white rounded-3xl p-5 shadow-[0_20px_40px_-15px_rgba(45,58,31,0.12)] border-l-4 border-l-[#B8A678] border-y border-r border-border/30 flex gap-4 items-start relative hover:-translate-y-1 transition-transform"
              >
                <img
                  src={reviews[indices[1]].img}
                  alt={reviews[indices[1]].name}
                  className="w-12 h-12 rounded-full object-cover shrink-0 border border-border/50 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-sans font-semibold text-[#2D3A1F] text-sm sm:text-base leading-tight">
                    {reviews[indices[1]].name}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#2D3A1F]/80 leading-relaxed font-sans">
                    {reviews[indices[1]].text}
                  </p>
                </div>
                <span className="text-3xl text-[#B8A678] font-serif leading-none absolute top-4 right-5 select-none">
                  ”
                </span>
              </motion.div>

              {/* Card 3: Staggered Right */}
              <motion.div
                key={`card-2-${reviews[indices[2]].name}`}
                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                animate={{ opacity: 0.75, x: 0, scale: 0.97 }}
                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.1 }}
                className="ml-auto w-[90%] bg-white rounded-3xl p-5 shadow-[0_10px_20px_-8px_rgba(45,58,31,0.05)] border border-border/30 flex gap-4 items-start relative hover:opacity-100 transition-opacity"
              >
                <img
                  src={reviews[indices[2]].img}
                  alt={reviews[indices[2]].name}
                  className="w-12 h-12 rounded-full object-cover shrink-0 border border-border/50 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-sans font-semibold text-primary text-sm sm:text-base leading-tight">
                    {reviews[indices[2]].name}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-primary/70 leading-relaxed font-sans">
                    {reviews[indices[2]].text}
                  </p>
                </div>
                <span className="text-3xl text-[#B8A678]/30 font-serif leading-none absolute top-4 right-5 select-none">
                  ”
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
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
    <section id="faq" className="bg-[#2D3A1F] text-[#F4F1E8] py-20 md:py-28 overflow-hidden">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-start">
          {/* Left Column */}
          <div className="space-y-5 lg:sticky lg:top-32">
            <div className="inline-block px-3 py-1 text-xs uppercase tracking-widest text-[#B8A678] border border-[#B8A678]/30 rounded-full font-semibold">
              FAQs
            </div>
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl tracking-tight text-white">
              Frequently asked <br />
              <span className="text-[#B8A678]">questions</span>
            </h2>
            <p className="text-sm sm:text-base text-[rgba(244,241,232,0.7)] leading-relaxed max-w-md font-sans">
              Find clear, honest answers to common questions about appointments, insurance,
              recovery, and what to expect during your care journey.
            </p>
          </div>

          {/* Right Column: Interactive Accordion */}
          <div className="space-y-2">
            {faqs.map((faq, i) => {
              const isOpen = activeIndex === i;
              return (
                <div
                  key={i}
                  className="border-b border-[rgba(244,241,232,0.15)] pb-4 transition-colors"
                >
                  <button
                    onClick={() => setActiveIndex(isOpen ? null : i)}
                    className="w-full py-4 flex justify-between items-center text-left gap-4 group focus:outline-none"
                  >
                    <span className="font-sans font-medium text-base sm:text-lg text-white group-hover:text-[#B8A678] transition-colors pr-2">
                      {faq.q}
                    </span>
                    <span className="text-lg font-light text-[#B8A678] shrink-0 w-6 h-6 rounded-full border border-[rgba(244,241,232,0.15)] flex items-center justify-center transition-transform duration-300">
                      {isOpen ? "×" : "+"}
                    </span>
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
                        <p className="py-2 text-sm text-[rgba(244,241,232,0.75)] leading-relaxed font-sans max-w-xl">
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
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <div className="grid gap-8 rounded-[32px] border border-border bg-surface p-10 sm:p-14 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:p-20">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Take the first step toward living without pain.
            </h2>
            <p className="mt-5 max-w-xl text-primary/75">
              Don't let pain keep you from enjoying everyday life. Schedule your consultation today
              and receive expert orthopedic care focused on restoring your strength, mobility, and
              confidence.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href="#contact" className="btn-primary w-full">
              <HugeiconsIcon icon={Calendar01Icon} size={16} />
              Book Appointment
            </a>
            <a href="tel:+15551234567" className="btn-secondary w-full">
              <HugeiconsIcon icon={Call02Icon} size={16} />
              Call Our Office
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<null | "ok">(null);
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
            Contact
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold text-primary sm:text-4xl lg:text-5xl">
            Book your appointment.
          </h2>
          <p className="mt-4 max-w-md text-primary/70">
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
            ].map(({ icon: Icon, title, detail }) => (
              <div key={title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface text-primary">
                  <HugeiconsIcon icon={Icon} size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <div className="text-sm font-medium text-primary">{title}</div>
                  <div className="whitespace-pre-line text-sm text-primary/70">{detail}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 overflow-hidden rounded-3xl border border-border">
            <iframe
              title="Clinic location map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-97.7631%2C30.2472%2C-97.7331%2C30.2672&layer=mapnik"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setStatus("ok");
          }}
          className="card-soft h-fit space-y-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full Name" name="name" required />
            <Field label="Phone" name="phone" type="tel" required />
          </div>
          <Field label="Email" name="email" type="email" required />
          <div>
            <label className="mb-2 block text-sm font-medium text-primary">Reason for visit</label>
            <select className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm text-primary outline-none focus:border-accent">
              <option>Joint pain</option>
              <option>Sports injury</option>
              <option>Second opinion</option>
              <option>Surgical consultation</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-primary">
              Tell us how we can help
            </label>
            <textarea
              rows={4}
              className="w-full resize-none rounded-2xl border border-border bg-background p-4 text-sm text-primary outline-none focus:border-accent"
              placeholder="Briefly describe your symptoms or goals."
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            <HugeiconsIcon icon={Calendar01Icon} size={16} />
            Request appointment
          </button>
          {status === "ok" && (
            <div className="flex items-center gap-2 rounded-xl bg-background p-3 text-sm text-primary">
              <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} className="text-accent" />
              Thanks — we'll reach out within one business day.
            </div>
          )}
          <p className="text-xs text-primary/60">
            Your information stays private and is used only to schedule your visit.
          </p>
        </form>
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
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-primary">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm text-primary outline-none focus:border-accent"
      />
    </div>
  );
}

export function Footer() {
  const socialIcons = [
    { icon: Facebook01Icon, href: "#", label: "Facebook" },
    { icon: InstagramIcon, href: "#", label: "Instagram" },
    { icon: Linkedin01Icon, href: "#", label: "LinkedIn" },
    { icon: Mail01Icon, href: "#", label: "Email" },
    { icon: Call02Icon, href: "tel:+15551234567", label: "Phone" },
  ];

  return (
    <footer className="bg-[#2D3A1F] text-[rgba(244,241,232,0.8)] border-t border-[rgba(244,241,232,0.15)] font-sans">
      <div className="container-page py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1.6fr]">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#B8A678] text-[#2D3A1F]">
                <HugeiconsIcon icon={Bone01Icon} size={16} strokeWidth={2} />
              </span>
              <span className="font-display text-xl font-bold text-[#F4F1E8] tracking-tight">
                OrthoCare
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm text-[rgba(244,241,232,0.8)] leading-relaxed">
              Helping you move better with advanced, compassionate orthopedic care built entirely
              around your active lifestyle and recovery goals.
            </p>
          </div>

          {/* Quick Links Column */}
          <FooterCol
            title="Quick Links"
            items={[
              { label: "Home", href: "/#home" },
              { label: "About", href: "/about" },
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
            {/* Circular Social Buttons with dark icons inside solid gold background */}
            <div>
              <div className="font-display text-xs uppercase tracking-[0.15em] text-[#B8A678] font-semibold mb-3">
                Connect With Us
              </div>
              <div className="flex flex-wrap gap-2.5">
                {socialIcons.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    aria-label={item.label}
                    className="grid h-10 w-10 place-items-center rounded-full bg-[#B8A678] text-[#2D3A1F] hover:scale-105 transition-all shadow-md hover:bg-[#B8A678]/90"
                  >
                    <HugeiconsIcon icon={item.icon} size={18} strokeWidth={2} />
                  </a>
                ))}
              </div>
            </div>

            {/* Premium Newsletter Box matching UI image */}
            <div className="space-y-3">
              <div className="text-sm font-semibold text-[#F4F1E8] font-display">
                Subscribe to the OrthoCare Newsletter
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you for subscribing to our newsletter!");
                }}
                className="bg-[#F4F1E8] rounded-full flex items-center p-1.5 shadow-lg border border-transparent focus-within:ring-2 focus-within:ring-[#B8A678] max-w-md w-full"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="bg-transparent text-[#2D3A1F] px-4 text-xs md:text-sm outline-none flex-1 border-none placeholder:text-[#2D3A1F]/50 font-sans"
                />
                <button
                  type="submit"
                  className="bg-[#2D3A1F] text-[#F4F1E8] rounded-full px-6 py-2 text-xs font-semibold hover:bg-[#2D3A1F]/90 transition-colors shadow-md font-sans"
                >
                  Subscribe
                </button>
              </form>
              <div className="text-[10px] text-[rgba(244,241,232,0.65)] max-w-sm">
                By submitting, you acknowledge OrthoCare's Privacy Policy. You may opt out at any
                time.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & legal links matching UI image */}
        <div className="mt-16 pt-8 border-t border-[rgba(244,241,232,0.15)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-[rgba(244,241,232,0.65)]">
          <div>
            © {new Date().getFullYear()} OrthoCare Inc. All rights reserved. Helping you move
            better.
          </div>
          <div className="flex flex-wrap gap-6 text-[rgba(244,241,232,0.8)]">
            <a href="#" className="hover:text-white hover:text-[#B8A678] transition-colors">
              Privacy Preferences
            </a>
            <a href="#" className="hover:text-white hover:text-[#B8A678] transition-colors">
              Legal
            </a>
            <a href="#" className="hover:text-white hover:text-[#B8A678] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white hover:text-[#B8A678] transition-colors">
              Sitemap
            </a>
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
  return (
    <div>
      <div className="font-display text-sm font-semibold text-[#F4F1E8] tracking-wider mb-4">
        {title}
      </div>
      <ul className="space-y-3 text-sm">
        {items.map((i) => (
          <li key={i.label}>
            <a
              href={i.href}
              className="text-[rgba(244,241,232,0.8)] hover:text-[#B8A678] transition-colors text-sm font-sans"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
