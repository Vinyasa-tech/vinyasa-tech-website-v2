
import { ArrowUpRight, Mail, MapPin, Phone, ChevronRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { services } from "@/data/services";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://in.linkedin.com/company/vinyasa-tech-solutions",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/vinyasa_tech/",
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/vinyasagroup/",
    icon: FaFacebookF,
  },
  {
    label: "X",
    href: "https://x.com/vinyasa_group",
    icon: FaXTwitter,
  },
];

function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleProjectsClick = () => {
    const scrollToProjects = () => {
      const section = document.getElementById("projects");
      if (!section) return false;

      const top =
        section.getBoundingClientRect().top + window.scrollY - 80;

      window.scrollTo({
        top: Math.max(0, top),
        left: 0,
        behavior: "smooth",
      });

      return true;
    };

    if (location.pathname === "/") {
      requestAnimationFrame(() =>
        requestAnimationFrame(scrollToProjects),
      );
      return;
    }

    navigate("/");

    let attempts = 0;

    const tryScroll = () => {
      if (scrollToProjects()) return;

      if (++attempts < 30) {
        window.setTimeout(tryScroll, 100);
      }
    };

    window.setTimeout(tryScroll, 100);
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[#17144F] !text-white">

      {/* =========================================
          MOBILE FOOTER
      ========================================= */}

      <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#332B78] via-[#302A78] to-[#292465] px-5 pt-4 md:hidden">

        {/* LOGO AND DESCRIPTION */}

        <div className="border-b border-[#B6A9EA]/25 pb-3">

          <Link
            to="/"
            className="inline-flex w-full items-center"
            aria-label="VINYASA Home"
          >
            <img
  src="/images/vinyasa-logo.png"
  alt="VINYASA - Expect the unexpected"
  className="footer-mobile-logo object-contain object-left"
/>
          </Link>

          <p className="mt-2 max-w-[400px] text-[13px] leading-5 text-[#E4DFF7]">
            Digital solutions designed to help businesses build, grow and
            move forward.
          </p>

          {/* SOCIAL MEDIA */}

          <div className="mt-2 flex items-center gap-2">

            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#30277D]/70 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#5143A0]"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}

          </div>

        </div>

        {/* QUICK LINKS */}

        <div className="border-b border-[#B6A9EA]/25 py-3">

          <div className="mb-2 flex items-center gap-2">

            <span className="h-1 w-6 shrink-0 rounded-full bg-[#C2A8FF]" />

            <h2 className="text-[15px] font-bold tracking-tight text-white">
              Quick Links
            </h2>

          </div>

          <ul className="grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-2 gap-y-2">

            {quickLinks.map((item) => (
              <li key={item.label}>

                {item.label === "Projects" ? (
                  <button
                    type="button"
                    onClick={handleProjectsClick}
                    className="flex items-center gap-2 text-left text-[14px] text-white transition-colors hover:text-[#D1C1FF]"
                  >
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#C2A8FF]" />
                    <span>Projects</span>
                  </button>
                ) : (
                  <Link
                    to={item.href}
                    className="flex items-center gap-2 text-[14px] text-white transition-colors hover:text-[#D1C1FF]"
                  >
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#C2A8FF]" />
                    <span>{item.label}</span>
                  </Link>
                )}

              </li>
            ))}

          </ul>

        </div>

        {/* CONTACT */}

        <div className="py-3">

          <div className="mb-4 flex items-center gap-3">

            <span className="h-1 w-6 shrink-0 rounded-full bg-[#C2A8FF]" />

            <h2 className="text-[15px] font-bold tracking-tight text-white">
              Contact
            </h2>

          </div>

          <div className="space-y-3">

            {/* EMAIL */}

            <div className="flex min-w-0 items-center gap-2">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#30277D]/70 text-white">
                <Mail className="h-5 w-5" />
              </div>

  

              <a
                href="mailto:vinyasatechsolution@gmail.com"
                className="min-w-0 whitespace-nowrap text-[12px] text-white hover:text-[#D1C1FF] min-[400px]:text-[13px]"
              >
                vinyasatechsolution@gmail.com
              </a>

            </div>

            {/* PHONE */}

            <div className="flex min-w-0 items-center gap-2.5">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#30277D]/70 text-white">
                <Phone className="h-5 w-5" />
              </div>

             

              <p className="whitespace-nowrap text-[12px] text-white min-[400px]:text-[13px]">
                +91 8277968916 / +91 9148758916
              </p>

            </div>

            {/* LOCATION */}

            <div className="flex min-w-0 items-start gap-2.5">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#30277D]/70 text-white">
                <MapPin className="h-5 w-5" />
              </div>

              <p className="pt-0.5 text-[13px] leading-[1.5] text-white">
                Smart Tower, 1st Floor, Balmata New Road,
                Mangalore – 575003
              </p>

            </div>

          </div>

        </div>

        {/* MOBILE COPYRIGHT */}

        <div className="-mx-5 border-t border-[#B6A9EA]/25 px-5 py-3">

          <div className="flex items-center justify-center gap-3">

            <p className="shrink-0 text-center text-[11px] text-[#E4DFF7] min-[400px]:text-[12px]">
              © 2026 VINYASA. All rights reserved.
            </p>

          </div>

        </div>

      </div>

      {/* =========================================
          DESKTOP / TABLET FOOTER
          ORIGINAL DESIGN PRESERVED
      ========================================= */}

      <div className="hidden md:block">

        <div className="mx-auto max-w-7xl px-3 py-3 sm:px-5 sm:py-5 md:px-6 md:py-6 lg:px-8">

          <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:gap-x-6 md:gap-x-7 lg:grid-cols-[1.25fr_0.7fr_1.2fr_1fr] lg:gap-7">

            {/* LOGO */}

            <div className="order-1 min-w-0">

              <Link
                to="/"
                className="group inline-flex items-center"
                aria-label="VINYASA Home"
              >
                <img
                  src="/images/vinyasa-logo.png"
                  alt="VINYASA - Expect the unexpected"
                  className="w-[145px] object-contain sm:w-[165px] md:w-[175px]"
                />
              </Link>

              <p className="mt-2 max-w-[230px] text-[12px] leading-5 text-white md:text-[13px]">
                Digital solutions designed to help businesses build, grow and
                move forward.
              </p>

              <div className="mt-3 flex gap-1.5">

                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/5 !text-[#D8D4F0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8D4F0] hover:bg-[#D8D4F0] hover:!text-[#3D358B]"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  );
                })}

              </div>

            </div>

            {/* SERVICES */}

            <div className="order-4 hidden lg:block lg:ml-0">

              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] !text-white md:text-[13px]">
                Services
              </h2>

              <ul className="mt-2 space-y-0.5">

                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="group inline-flex items-center gap-1 text-[12px] leading-5 text-white transition-colors duration-200 hover:!text-white md:text-[13px]"
                    >
                      {service.title}

                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}

              </ul>

            </div>

            {/* QUICK LINKS */}

            <div className="order-2 min-w-0 lg:ml-5">

              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-white md:text-[13px]">
                Quick Links
              </h2>

              <ul className="mt-2 space-y-1">

                {quickLinks.map((item) => (
                  <li key={item.label}>

                    {item.label === "Projects" ? (
                      <button
                        type="button"
                        onClick={handleProjectsClick}
                        className="group inline-flex items-center gap-1 !text-[12px] !text-white transition-colors duration-200 hover:!text-white"
                      >
                        Projects

                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </button>
                    ) : (
                      <Link
                        to={item.href}
                        className="group inline-flex items-center gap-1 text-[12px] text-white transition-colors duration-200 hover:!text-white md:text-[13px]"
                      >
                        {item.label}

                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </Link>
                    )}

                  </li>
                ))}

              </ul>

            </div>

            {/* CONTACT */}

            <div className="order-3 col-start-1 min-w-0 lg:col-start-auto lg:ml-0">

              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] !text-white md:text-[13px]">
                Contact
              </h2>

              <div className="mt-2 space-y-3">

                {/* EMAIL */}

                <div className="flex min-w-0 items-start gap-2">

                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/5 !text-[#D8D4F0]">
                    <Mail className="h-3.5 w-3.5" />
                  </div>

                  <div className="min-w-0 flex-1">

                    <a
                      href="mailto:vinyasatechsolution@gmail.com"
                      className="mt-0.5 block whitespace-nowrap text-[12px] leading-5 !text-white hover:!text-[#D8D4F0] sm:text-[12px] md:text-[13px]"
                    >
                      vinyasatechsolution@gmail.com
                    </a>

                  </div>
                </div>

                {/* PHONE */}

                <div className="flex min-w-0 items-start gap-2">

                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/5 !text-[#D8D4F0]">
                    <Phone className="h-3.5 w-3.5" />
                  </div>

                  <div className="min-w-0">

                    <a
                      href="tel:+918277968916"
                      className="mt-0.5 block text-[12px] !text-white hover:!text-[#D8D4F0] md:text-[13px]"
                    >
                      +91 8277968916
                    </a>

                    <a
                      href="tel:+919148758916"
                      className="block text-[12px] !text-white hover:!text-[#D8D4F0] md:text-[13px]"
                    >
                      +91 9148758916
                    </a>

                  </div>
                </div>

                {/* LOCATION */}

                <div className="flex min-w-0 items-start gap-2">

                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/5 !text-[#D8D4F0]">
                    <MapPin className="h-3.5 w-3.5" />
                  </div>

                  <div className="min-w-0">

                    <p className="mt-0.5 text-[12px] leading-5 !text-white md:text-[13px]">
                      Smart Tower, 1st Floor,
                      <br />
                      Balmata New Road,
                      <br />
                      Mangalore – 575003
                    </p>

                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

        {/* BOTTOM FOOTER */}

        <div className="border-t border-[#D8D4F0]/15 bg-[#17144F]">

          <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-2.5 sm:px-6 sm:py-3">

            <p className="text-center text-[11px] text-white sm:text-[12px]">
              © 2026 VINYASA. All rights reserved.
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
