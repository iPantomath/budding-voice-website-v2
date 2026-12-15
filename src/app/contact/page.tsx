import { Mail, Phone, Clock, Share2, MapPin, type LucideIcon } from "lucide-react";
import { Container, Section, SectionHeading, Card, Reveal } from "@/components/ui";
import { HeroSection } from "@/components/hero";
import { ContactForm } from "@/components/forms";
import {
  generatePageMetadata,
  generateStructuredData,
  generateWebPageSchema,
} from "@/lib/metadata";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/constants";
import { CONTACT_INFO } from "@/constants/contact";

const TITLE = "Contact";
const DESCRIPTION =
  "Get in touch with Budding Voice. Book a trial class, enquire about school partnerships or corporate training, and contact us via WhatsApp, email or our form.";
const PATH = "/contact";

export const metadata = generatePageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: `${SITE_CONFIG.url}${SITE_CONFIG.placeholderImage}`,
});

interface ContactLine {
  text: string;
  href?: string;
  external?: boolean;
}

interface ContactDetail {
  icon: LucideIcon;
  label: string;
  lines: ContactLine[];
  note?: string;
}

const { whatsappNumber, phoneHref, email, operatingHours, social, location } =
  CONTACT_INFO;

const contactDetails: ContactDetail[] = [
  {
    icon: Phone,
    label: "Call / WhatsApp",
    lines: [
      { text: whatsappNumber, href: phoneHref },
      { text: "Chat with us on WhatsApp", href: getWhatsAppUrl(), external: true },
    ],
  },
  {
    icon: Mail,
    label: "Email",
    lines: [{ text: email, href: `mailto:${email}` }],
  },
  {
    icon: Clock,
    label: "Operating Hours",
    lines: [{ text: operatingHours.days }, { text: operatingHours.time }],
    note: operatingHours.note,
  },
  {
    icon: Share2,
    label: "Social Media",
    lines: [
      {
        text: `Instagram: ${social.instagram.handle}`,
        href: social.instagram.url,
        external: true,
      },
      { text: `Facebook: ${social.facebook.name}` },
    ],
  },
  {
    icon: MapPin,
    label: "Location",
    lines: [
      { text: "Open in Google Maps", href: location.googleMaps, external: true },
      { text: "Open in Waze", href: location.waze, external: true },
    ],
  },
];

const LINK_CLASSES =
  "rounded font-medium text-orange underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2";

export default function ContactPage() {
  const schema = generateWebPageSchema(
    `${TITLE} | ${SITE_CONFIG.name}`,
    DESCRIPTION,
    `${SITE_CONFIG.url}${PATH}`,
    [
      { name: "Home", url: SITE_CONFIG.url },
      { name: "Contact", url: `${SITE_CONFIG.url}${PATH}` },
    ]
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateStructuredData(schema)}
      />
      {/* Hero Section */}
      <HeroSection
        eyebrow="Get in Touch"
        headline="Let's Start the Conversation"
        supportingText="Whether you're looking for the right programme, exploring a school partnership or planning corporate training, we'd love to hear from you."
        showVisual={false}
      />

      {/* Enquiry Form Section */}
      <Section padding="lg">
        <Container>
          <div className="mx-auto max-w-2xl">
            <SectionHeading
              title="Send Us an Enquiry"
              subtitle="Fill in your details and we'll prepare a message you can send us directly on WhatsApp."
              centered={false}
              maxWidth={false}
            />

            <Card padding="lg">
              <ContactForm />
            </Card>
          </div>
        </Container>
      </Section>

      {/* Contact Information Section */}
      <Section alternateBackground padding="lg">
        <Container>
          <SectionHeading title="Other Ways to Reach Us" />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {contactDetails.map((detail, index) => (
              <Reveal key={detail.label} index={index}>
                <Card className="flex h-full flex-col">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-orange/10">
                    <detail.icon className="h-5 w-5 text-orange" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 font-bold text-text-primary">
                    {detail.label}
                  </h3>
                  <ul className="space-y-1 text-sm leading-relaxed text-text-secondary">
                    {detail.lines.map((line) => (
                      <li key={line.text}>
                        {line.href ? (
                          <a
                            href={line.href}
                            className={LINK_CLASSES}
                            {...(line.external && {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            })}
                          >
                            {line.text}
                          </a>
                        ) : (
                          line.text
                        )}
                      </li>
                    ))}
                  </ul>
                  {detail.note && (
                    <p className="mt-3 text-sm italic text-text-secondary">
                      {detail.note}
                    </p>
                  )}
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
