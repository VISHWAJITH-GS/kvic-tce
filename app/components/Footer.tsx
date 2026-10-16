import Link from "next/link";
import ContourBackdrop from "./ContourBackdrop";
import RecompileText from "./RecompileText";

const NAV_LINKS = [
  { href: "/events", labelEn: "Events", labelTa: "நிகழ்வுகள்" },
  { href: "/about", labelEn: "About", labelTa: "அறிமுகம்" },
];

const SOCIAL_LINKS = [
  {
    label: "TCE Website",
    href: "https://www.tce.edu",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    label: "KVIC Website",
    href: "https://www.kvic.gov.in",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/school/thiagarajar-college-of-engineering/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#23150d] text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <ContourBackdrop />
      </div>
      <div className="relative z-10">

      <div className="border-b border-white/10 px-6 sm:px-10 md:px-16 py-10 md:py-14">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-start md:justify-between gap-10 md:gap-6">

          <div className="flex flex-col gap-3 max-w-xs">
            <div className="flex items-center gap-3">
              <img
                src="/tce-logo.png"
                alt="Thiagarajar College of Engineering"
                className="h-10 w-auto object-contain"
              />
              <span className="font-clash font-bold text-lg sm:text-xl tracking-wide uppercase text-white">
                <RecompileText en="PEOPLE'S EDUCATION PROGRAMME" ta="மக்கள் கல்வித் திட்டம்" />
              </span>
            </div>
            <p className="text-[#d49b6a]/80 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] mt-1">
              Thiagarajar College of Engineering
            </p>
            <div className="flex items-center gap-4 mt-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  data-cursor={s.label}
                  className="text-white/60 hover:text-[#d49b6a] transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:block w-px bg-white/10 self-stretch mx-4" />
          <div className="md:hidden h-px bg-white/10 w-full" />

          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-semibold mb-1">
              Pages
            </span>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-cursor={link.labelEn}
                className="text-sm sm:text-base font-semibold text-white/70 hover:text-[#d49b6a] transition-colors duration-200 uppercase tracking-wide"
              >
                <RecompileText en={link.labelEn} ta={link.labelTa} />
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-semibold mb-1">
              Contact & Venue
            </span>
            <a
              href="mailto:contact@tce.edu"
              data-cursor="Email"
              className="text-sm sm:text-base font-semibold text-white/70 hover:text-[#d49b6a] transition-colors duration-200"
            >
              contact@tce.edu
            </a>
            <span className="text-sm font-semibold text-white/50">
              Thiagarajar College of Engineering
            </span>
            <span className="text-sm font-semibold text-white/50">
              Thiruparankundram, Madurai 625015
            </span>
            <span className="text-xs text-[#d49b6a]/80 mt-1">
              Khadi and Village Industries Commission (KVIC), Ministry of MSME, Govt. of India
            </span>
          </div>

        </div>
      </div>
      
      <div className="px-6 sm:px-10 md:px-16 py-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-center sm:text-left">
          <p className="text-[11px] sm:text-xs text-white/40 uppercase tracking-[0.15em] leading-relaxed">
            Organized jointly by{" "}
            <span className="text-[#d49b6a]/80">KVIC & Thiagarajar College of Engineering</span>
            {" · "}
            <span className="text-white/50">Madurai, Tamil Nadu</span>
          </p>
          <p className="text-[11px] sm:text-xs text-white/30 uppercase tracking-[0.15em]">
            © {new Date().getFullYear()}{" "}
            <RecompileText en="People's Education Programme" ta="மக்கள் கல்வித் திட்டம்" />. All rights reserved.
          </p>
        </div>
      </div>
      </div>

    </footer>
  );
};

export default Footer;
