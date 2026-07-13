import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Award01Icon,
  Book02Icon,
  CheckmarkCircle01Icon,
  DiplomaIcon,
  DoctorIcon,
  LicenseIcon,
  SparklesIcon,
  StethoscopeIcon,
  UserGroupIcon,
  ActivityIcon,
  HeartPulseIcon,
  StarIcon,
} from "@hugeicons/core-free-icons";
import { Nav, Footer } from "./index";
import doctorImg from "@/assets/doctor-portrait.jpg";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

interface Specialist {
  id: string;
  name: string;
  role: string;
  category: "Surgical" | "Sports Medicine" | "Rehabilitation" | "Spine Care";
  image: string;
  specialty: string;
  experience: string;
  education: string[];
  certifications: string[];
  bio: string;
  focus: string[];
}

function AboutPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedSpecialist, setSelectedSpecialist] = useState<Specialist | null>(null);

  const specialists: Specialist[] = [
    {
      id: "dr-robert-chen",
      name: "Dr. Robert Chen, MD",
      role: "Chief Orthopedic Surgeon & Founder",
      category: "Surgical",
      image: doctorImg,
      specialty: "Robotic-Assisted Joint Replacement (Hip & Knee)",
      experience: "15+ Years",
      education: [
        "Doctor of Medicine, Harvard Medical School",
        "Orthopedic Residency, Johns Hopkins Hospital",
        "Fellowship in Adult Reconstruction, Mayo Clinic",
      ],
      certifications: [
        "Board Certified, American Board of Orthopedic Surgery (ABOS)",
        "Active Fellow, American Academy of Orthopaedic Surgeons (AAOS)",
      ],
      bio: "With over 15 years of surgical excellence, Dr. Chen pioneered robotic-assisted and minimally invasive joint reconstruction procedures at OrthoCare. He is dedicated to helping patients achieve optimal mechanics, smooth healing, and rapid returns to their favorite activities.",
      focus: [
        "Robotic Hip Arthroplasty",
        "Partial & Total Knee Replacement",
        "Revision Joint Surgery",
      ],
    },
    {
      id: "dr-amanda-ross",
      name: "Dr. Amanda Ross, MD, PhD",
      role: "Director of Sports Medicine",
      category: "Sports Medicine",
      image:
        "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=600&h=750&q=80",
      specialty: "Arthroscopic Shoulder Repair & Ligament Reconstruction",
      experience: "12+ Years",
      education: [
        "Doctor of Medicine & PhD in Biomechanics, Stanford University",
        "Sports Medicine Fellowship, Hospital for Special Surgery (HSS)",
      ],
      certifications: [
        "Board Certified, American Board of Orthopedic Surgery (ABOS)",
        "Certificate of Added Qualification in Sports Medicine",
      ],
      bio: "A former competitive track athlete, Dr. Ross understands the drive to return to the sport you love. She specializes in arthroscopic 'keyhole' ligament reconstructions, rotator cuff repairs, and advanced biologic joint preservation therapies.",
      focus: [
        "ACL & Meniscus Reconstruction",
        "Rotator Cuff Repair",
        "Cartilage Restoration & Biologics",
      ],
    },
    {
      id: "dr-marcus-vance",
      name: "Dr. Marcus Vance, PT, DPT",
      role: "Chief of Physical Therapy & Rehabilitation",
      category: "Rehabilitation",
      image:
        "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&h=750&q=80",
      specialty: "Clinical Biomechanics & Post-Surgical Recovery Protocols",
      experience: "10+ Years",
      education: [
        "Doctor of Physical Therapy, University of Southern California (USC)",
        "Board Certified Orthopedic Clinical Specialist (OCS) Residency",
      ],
      certifications: [
        "Certified Orthopedic Manual Therapist (COMT)",
        "Titleist Performance Institute (TPI) Medical Practitioner",
      ],
      bio: "Dr. Vance believes that surgery is only the beginning of recovery. He designs personalized, biomechanically-driven rehabilitation plans that restore coordination, functional strength, and physical confidence safely and sustainably.",
      focus: [
        "Post-Operative Rehabilitation",
        "Kinematic Movement Assessment",
        "Athletic Strength Conditioning",
      ],
    },
    {
      id: "dr-sarah-jenkins",
      name: "Dr. Sarah Jenkins, MD",
      role: "Chief of Spine & Conservative Care",
      category: "Spine Care",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&h=750&q=80",
      specialty: "Scoliosis Therapy & Non-Surgical Spinal Decompression",
      experience: "14+ Years",
      education: [
        "Doctor of Medicine, Columbia University Vagelos College of Physicians and Surgeons",
        "Spine Fellowship, Cleveland Clinic",
      ],
      certifications: [
        "Board Certified, American Board of Orthopedic Surgery (ABOS)",
        "Member, North American Spine Society (NASS)",
      ],
      bio: "Dr. Jenkins specializes in correcting and managing spinal deformities, chronic back stiffness, and disc issues. She is a passionate advocate for conservative, non-surgical treatment pathways, utilizing advanced decompression therapies and custom bracing.",
      focus: [
        "Non-Surgical Disc Treatments",
        "Adult & Pediatric Scoliosis Care",
        "Custom Spinal Orthesics",
      ],
    },
  ];

  const categories = ["All", "Surgical", "Sports Medicine", "Rehabilitation", "Spine Care"];

  const filteredSpecialists =
    activeCategory === "All"
      ? specialists
      : specialists.filter((s) => s.category === activeCategory);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Nav />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24 bg-[#2D3A1F] text-white">
        {/* Subtle geometric overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#B8A678_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="container-page relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 text-xs uppercase tracking-widest text-[#B8A678] border border-[#B8A678]/40 rounded-full font-semibold mb-4 bg-white/5">
              <HugeiconsIcon icon={SparklesIcon} size={12} className="text-[#B8A678]" />
              Meet Our Team
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight text-white tracking-tight">
              A Specialized Group <br />
              Dedicated to <span className="text-[#B8A678]">Your Movement.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl font-sans">
              Our clinic brings together world-class surgeons, rehabilitation experts, and
              specialized practitioners. We operate under a single unified philosophy: providing
              precise diagnostics and compassionate, individualized recovery pathways.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Specialty Filter & Specialists Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/40 pb-8">
            <div>
              <h2 className="font-display text-3xl font-semibold text-primary tracking-tight">
                Our Specialists
              </h2>
              <p className="mt-2 text-sm text-primary/70 max-w-md font-sans">
                Filter by practice area to find the specialist best matched to your diagnostic or
                recovery goals.
              </p>
            </div>

            {/* Pill Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-primary text-white shadow-md shadow-primary/10"
                      : "bg-surface text-primary/80 hover:bg-[#E8E2D0] border border-border/20"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid list of Specialists */}
          <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <AnimatePresence mode="popLayout">
              {filteredSpecialists.map((s, index) => (
                <motion.div
                  layout
                  key={s.id}
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white rounded-[32px] overflow-hidden border border-border/30 shadow-[0_15px_30px_-10px_rgba(45,58,31,0.06)] hover:shadow-[0_25px_40px_-15px_rgba(45,58,31,0.12)] transition-all flex flex-col sm:flex-row h-full group"
                >
                  {/* Photo Column */}
                  <div className="sm:w-[42%] h-[280px] sm:h-full relative overflow-hidden shrink-0">
                    <img
                      src={s.image}
                      alt={s.name}
                      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent sm:hidden" />

                    {/* Role Overlay Badge on image */}
                    <div className="absolute top-4 left-4 bg-[#2D3A1F]/90 backdrop-blur-sm border border-white/10 text-white rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider uppercase">
                      {s.category}
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-primary tracking-tight">
                        {s.name}
                      </h3>
                      <div className="text-xs text-[#B8A678] font-semibold tracking-wide mt-1">
                        {s.role}
                      </div>

                      <div className="mt-4 flex items-center gap-2 text-xs text-primary/60">
                        <HugeiconsIcon icon={Award01Icon} size={14} className="text-[#B8A678]" />
                        <span>Experience: {s.experience}</span>
                      </div>

                      <div className="mt-2 text-xs font-medium text-primary bg-surface/50 border border-border/20 rounded-lg p-2.5 max-w-fit shrink-0">
                        Focus: {s.specialty}
                      </div>

                      <p className="mt-4 text-xs sm:text-sm text-primary/70 leading-relaxed font-sans line-clamp-3">
                        {s.bio}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-border/30 flex items-center justify-between">
                      <div className="flex gap-1.5">
                        {s.focus.slice(0, 2).map((item, i) => (
                          <span
                            key={i}
                            className="bg-surface text-primary/70 border border-border/10 rounded-full px-2.5 py-1 text-[10px] font-medium"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => setSelectedSpecialist(s)}
                        className="text-xs font-bold text-accent hover:text-[#2D3A1F] transition-colors inline-flex items-center gap-1 shrink-0 group/btn font-sans"
                      >
                        Read Profile
                        <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                          →
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Clinical Standards Section */}
      <section className="py-20 md:py-28 bg-[#F5F3EC] border-t border-b border-border/40 overflow-hidden">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-center">
            {/* Philosophy text */}
            <div className="max-w-xl">
              <div className="text-xs uppercase tracking-[0.2em] text-[#B8A678] font-semibold mb-3">
                Our Standards
              </div>
              <h2 className="font-display text-4xl font-semibold text-primary tracking-tight sm:text-5xl leading-tight">
                An Integrated Care Philosophy.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-primary/70 leading-relaxed font-sans">
                At OrthoCare, we dismantle the traditional barrier between surgical diagnostics and
                recovery physical therapy. Our surgeons and sports therapists collaborate daily,
                reviewing progress scans together to form a seamless treatment flow.
              </p>
              <p className="mt-4 text-sm sm:text-base text-primary/70 leading-relaxed font-sans">
                This collective approach means fewer appointments, more accurate progress
                adjustments, and a comprehensive care group that stays connected to you throughout
                your entire recovery pathway.
              </p>

              <div className="mt-8 flex gap-6">
                <div className="flex items-center gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#2D3A1F]/5 text-[#2D3A1F]">
                    <HugeiconsIcon icon={CheckmarkCircle01Icon} size={18} />
                  </span>
                  <span className="text-sm font-semibold text-primary">Unified Care Groups</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#2D3A1F]/5 text-[#2D3A1F]">
                    <HugeiconsIcon icon={CheckmarkCircle01Icon} size={18} />
                  </span>
                  <span className="text-sm font-semibold text-primary">
                    Direct Doctor Messaging
                  </span>
                </div>
              </div>
            </div>

            {/* Standard Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: StethoscopeIcon,
                  title: "1. Precise Diagnosis",
                  desc: "We utilize dynamic diagnostic ultrasound and weight-bearing imaging to examine joint mechanisms in motion, preventing diagnostic blind spots.",
                },
                {
                  icon: ActivityIcon,
                  title: "2. Conservative Priority",
                  desc: "We explore every clinical non-surgical treatment pathway—including platelet-rich plasma, brace therapies, and manual work—prior to suggesting surgery.",
                },
                {
                  icon: HeartPulseIcon,
                  title: "3. Robotic Accuracy",
                  desc: "When surgical intervention is required, our board-certified surgeons employ robotic-guidance structures to guarantee sub-millimeter socket accuracy.",
                },
                {
                  icon: UserGroupIcon,
                  title: "4. Continuous Support",
                  desc: "Our active post-procedure pathway tracks clinical metrics daily, logging mobility scores and coordinating video therapy modules seamlessly.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-white rounded-3xl p-6 border border-border/30 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-surface text-primary mb-4">
                      <HugeiconsIcon icon={Icon} size={18} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-primary tracking-tight">
                      {title}
                    </h3>
                    <p className="mt-2 text-xs text-primary/70 leading-relaxed font-sans">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA block */}
      <section className="py-20 bg-background">
        <div className="container-page text-center max-w-3xl">
          <h2 className="font-display text-3xl font-semibold text-primary tracking-tight sm:text-4xl">
            Reclaim your active lifestyle with confidence.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-primary/70 font-sans max-w-xl mx-auto">
            Book a diagnostic consultation with one of our specialized practitioners today and start
            your tailored recovery journey.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a href="/#contact" className="btn-primary">
              Schedule Appointment
            </a>
            <a href="tel:+15551234567" className="btn-secondary">
              Call Our Clinic
            </a>
          </div>
        </div>
      </section>

      {/* Specialist Detail Modal (Expanding Card) */}
      <AnimatePresence>
        {selectedSpecialist && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSpecialist(null)}
              className="absolute inset-0 bg-[#2D3A1F]/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#F4F1E8] w-full max-w-2xl rounded-[32px] border border-border/40 overflow-hidden shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedSpecialist(null)}
                className="absolute top-4 right-4 z-20 h-10 w-10 grid place-items-center rounded-full bg-white/80 border border-border text-primary hover:bg-white transition-colors"
                aria-label="Close details"
              >
                ×
              </button>

              <div className="flex flex-col sm:flex-row gap-6 p-6 sm:p-8">
                {/* Image */}
                <div className="w-full sm:w-[35%] h-[240px] sm:h-auto min-h-[220px] relative rounded-2xl overflow-hidden shadow-md shrink-0">
                  <img
                    src={selectedSpecialist.image}
                    alt={selectedSpecialist.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>

                {/* Main details */}
                <div className="flex-1">
                  <div className="inline-block bg-[#2D3A1F]/10 border border-[#2D3A1F]/10 text-primary rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                    {selectedSpecialist.category}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#2D3A1F] mt-2">
                    {selectedSpecialist.name}
                  </h3>
                  <div className="text-xs text-[#B8A678] font-bold mt-1">
                    {selectedSpecialist.role}
                  </div>

                  <div className="mt-4 flex flex-col gap-1 text-xs text-[#2D3A1F]/70">
                    <div className="flex items-center gap-2">
                      <HugeiconsIcon icon={Award01Icon} size={14} className="text-[#B8A678]" />
                      <span>Experience: {selectedSpecialist.experience}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <HugeiconsIcon icon={StethoscopeIcon} size={14} className="text-[#B8A678]" />
                      <span>Focus: {selectedSpecialist.specialty}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-primary/80 leading-relaxed font-sans">
                    {selectedSpecialist.bio}
                  </p>
                </div>
              </div>

              {/* Education, credentials & focus */}
              <div className="p-6 sm:p-8 border-t border-border/30 bg-white grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display font-semibold text-sm text-[#2D3A1F] flex items-center gap-1.5 border-b border-border/20 pb-2 mb-3">
                    <HugeiconsIcon icon={DiplomaIcon} size={16} className="text-[#B8A678]" />
                    Education & Fellowships
                  </h4>
                  <ul className="space-y-2">
                    {selectedSpecialist.education.map((item, i) => (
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
                  <h4 className="font-display font-semibold text-sm text-[#2D3A1F] flex items-center gap-1.5 border-b border-border/20 pb-2 mb-3">
                    <HugeiconsIcon icon={LicenseIcon} size={16} className="text-[#B8A678]" />
                    Certifications & Boards
                  </h4>
                  <ul className="space-y-2">
                    {selectedSpecialist.certifications.map((item, i) => (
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

              {/* Footer row */}
              <div className="px-6 py-4 bg-surface/50 border-t border-border/30 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedSpecialist(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#2D3A1F] hover:bg-[#2D3A1F]/5 rounded-full transition-colors"
                >
                  Close
                </button>
                <a
                  href="/#contact"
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

      <Footer />
    </div>
  );
}
