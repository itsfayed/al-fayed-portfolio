export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://www.iamfayed.me");

export const CONTACT = {
  fullName: "Al Fayed",
  phoneDisplay: "+88 017-4151-6639",
  phoneHref: "tel:+8801741516639",
  email: "fayedal02@gmail.com",
  emailHref: "mailto:fayedal02@gmail.com",
  whatsappHref: "https://wa.me/8801741516639",
  linkedinDisplay: "linkedin.com/in/fayedispassionate",
  linkedinHref: "https://linkedin.com/in/fayedispassionate",
  instagramDisplay: "@alp.fayed",
  instagramHref:
    "https://www.instagram.com/alp.fayed?evlk=MWFvOWhucnN6cGQycA==",
  githubDisplay: "github.com/itsfayed",
  githubHref: "https://github.com/itsfayed",
  address: "Road-6, Block-D, Basundhara R/A, Dhaka-1212",
  locationShort: "Dhaka, Bangladesh",
} as const;

export const HERO_CUTOUT_PORTRAIT = "/images/hero_waistcoat_cutout.png";
export const MARKETING_WELCOME_VIDEO =
  "/projects/videos/fayed_marketing_welcome.mp4";
export const EDITORIAL_PORTRAIT = "/images/profile_editorial.jpg";
export const UIU_CAMPUS_IMAGES = {
  campus: "/images/uiu_campus.jpg",
  courtyard: "/images/uiu_courtyard.jpg",
} as const;

export const THESIS_PDF_HREF =
  "/docs/Al_Fayed_Bank_Profitability_Thesis_2026.pdf";
export const FIN_SCHOLARS_DRIVE_HREF =
  "https://drive.google.com/drive/folders/1SzdNvanbCz1Dq5yLQDFZcWaB3c9HUrgG?usp=sharing";
