/**
 * Central source of truth for Budding Voice's public contact details.
 *
 * Every consumer (Contact page, Footer, WhatsApp buttons, WhatsApp handoff)
 * reads from here rather than hardcoding values, so this is the only file
 * that needs to change.
 *
 * `whatsappNumber` is written in display format, including the country
 * code (e.g. "+60 12-258 8020"). It is used for both calls and WhatsApp.
 * WhatsApp links are generated from it by `getWhatsAppUrl` in
 * `@/lib/whatsapp`, which strips the spaces and symbols.
 */
const WHATSAPP_NUMBER = "+60 12-258 8020";

export const CONTACT_INFO = {
  whatsappNumber: WHATSAPP_NUMBER,
  phoneHref: `tel:${WHATSAPP_NUMBER.replace(/[^\d+]/g, "")}`,
  email: "info@sr-academy.com",
  operatingHours: {
    days: "Tuesday – Sunday",
    time: "9am – 6pm",
    note: "Please make an appointment before visiting us.",
  },
  social: {
    instagram: {
      handle: "@budding.voice",
      url: "https://www.instagram.com/budding.voice/",
    },
    facebook: {
      name: "Budding Voice",
    },
  },
  location: {
    googleMaps: "https://maps.app.goo.gl/VudSr9KoZKq1RQY79",
    waze: "https://ul.waze.com/ul?place=ChIJs_pKod81zDERSfdlB-sYbKU&ll=3.05515640%2C101.78922590&navigate=yes&utm_campaign=live_map&utm_source=waze_website&utm_medium=lm_share_location",
  },
};
