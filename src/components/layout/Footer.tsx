import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { cn } from "@/utils/cn";
import { CONTACT_INFO } from "@/constants/contact";

const CONTACT_LINK_CLASSES = cn(
  "inline-flex items-center gap-2 text-sm text-text-secondary",
  "transition-colors duration-200 hover:text-orange",
  "focus:outline-none focus:ring-2 focus:ring-orange focus:ring-offset-2 rounded px-1"
);

type FooterProps = React.HTMLAttributes<HTMLElement>;

const Footer = React.forwardRef<HTMLElement, FooterProps>(
  ({ className, ...props }, ref) => {
    const quickLinks = [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Contact", href: "/contact" },
    ];

    const programmeLinks = [
      { label: "Kaizen (4-7 years)", href: "/programmes/kaizen" },
      { label: "Orator (8-12 years)", href: "/programmes/orator" },
      { label: "Apex (13+ years)", href: "/programmes/apex" },
    ];

    return (
      <footer
        ref={ref}
        className={cn("relative border-t border-light-grey bg-white", className)}
        {...props}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/40 to-transparent"
        />
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-12 sm:py-16">
          {/* Footer Content Grid */}
          <div className="mb-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Branding Column */}
            <div className="lg:col-span-1">
              <Link href="/" className="inline-flex items-center gap-2">
                <Image
                  src="/images/brand/bv-logo.webp"
                  alt="Budding Voice logo"
                  width={48}
                  height={48}
                  className="h-12 w-12"
                />
                <div className="flex flex-col">
                  <span className="font-bold text-text-primary">
                    Budding Voice
                  </span>
                  <span className="text-xs text-text-secondary">
                    Communication & Leadership
                  </span>
                </div>
              </Link>
              <p className="mt-4 leading-relaxed text-sm text-text-secondary">
                Helping students discover their voice, build confidence, and
                grow with purpose.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-4 font-semibold text-text-primary">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "text-sm text-text-secondary transition-colors duration-200",
                        "hover:text-orange",
                        "focus:outline-none focus:ring-2 focus:ring-orange focus:ring-offset-2 rounded px-1"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Programmes */}
            <div>
              <h3 className="mb-4 font-semibold text-text-primary">
                Programmes
              </h3>
              <ul className="space-y-2">
                {programmeLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "text-sm text-text-secondary transition-colors duration-200",
                        "hover:text-orange",
                        "focus:outline-none focus:ring-2 focus:ring-orange focus:ring-offset-2 rounded px-1"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="mb-4 font-semibold text-text-primary">Contact</h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className={CONTACT_LINK_CLASSES}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className={CONTACT_LINK_CLASSES}
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {CONTACT_INFO.whatsappNumber}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.location.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Malaysia — open Budding Voice location in Google Maps (opens in a new tab)"
                    className={CONTACT_LINK_CLASSES}
                  >
                    <MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    Malaysia
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-light-grey" />

          {/* Footer Bottom */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4">
            <p className="text-sm text-text-secondary">
              © {new Date().getFullYear()} Budding Voice. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    );
  }
);

Footer.displayName = "Footer";

export { Footer, type FooterProps };
