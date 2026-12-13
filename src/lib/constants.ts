export const SITE_CONFIG = {
  name: "AWS Student Builder Group USJ",
  shortName: "AWS SBG USJ",
  university: "University of Sri Jayewardenepura",
  tagline: "Where Student Builders Architect the Cloud",
  description: "Build real cloud systems at USJ. Learn AWS, explore GenAI with Amazon Bedrock, and launch production projects with student developers.",
  url: "https://aws-sbg-usj.pages.dev",
  ogImage: "https://aws-sbg-usj.pages.dev/og-image.webp",
  ogImageWidth: 1731,
  ogImageHeight: 909,
  ogImageType: "image/webp",
  ogImageAlt: "AWS Student Builder Group USJ | University of Sri Jayewardenepura",
  githubStars: "1.2k",
  links: {
    github: "https://github.com/University-Of-Sri-Jayewardenepura",
    linkedin: "https://www.linkedin.com/company/aws-sbg-usj/",
    meetup: "https://www.meetup.com/aws-sbg-at-univ-of-sri-jayewardenepura-mattegoda-campus/",
    whatsapp: "https://whatsapp.com/channel/0029VbDAVOpAjPXPsgKZTW0p",
    usj: "https://www.sjp.ac.lk/",
    email: "awssbgusj@gmail.com",
    awsAcademy: "https://www.awsacademy.com/vforcesite/LMS_Login",
  },
  stats: [
    { label: "Active Builders", value: "350+" },
    { label: "Hands-on Workshops", value: "24+" },
    { label: "Certifications Pursued", value: "40+" },
    { label: "Cloud Projects Built", value: "15+" },
  ],
}

/**
 * Hero Section Configuration
 * --------------------------
 * The user can change the videoUrl link here at any time.
 * To use a local video: place your MP4/WebM in the /public folder (e.g. "/hero-bg-video.webm")
 * and set videoUrl: "/hero-bg-video.webm".
 */
export const HERO_CONFIG = {
  // === BACKGROUND VIDEO URL ===
  // Served from public/hero/
  videoUrl: "/hero/signal-v2.webm",
  videoFallbackUrl: "/hero/signal-v2.mp4",
  mobileVideoUrl: "/hero/signal-v2-mobile.mp4",
  // Video overlay opacity (0 to 1) to guarantee high text contrast
  videoOverlayOpacity: 0.65,

  // Large vertical stacked verbs in background/focal area
  verbs: [
    { id: "deploy", text: "DEPLOY", active: false },
    { id: "scale", text: "SCALE", active: false },
    { id: "gateway", text: "GATEWAY", active: true, showArrow: true },
    { id: "observe", text: "OBSERVE", active: false },
    { id: "protect", text: "PROTECT", active: false },
  ],

  // Bottom Left Headline & Description
  headline: "Where Student Builders\nArchitect the Cloud",
  description:
    "Build real cloud systems at USJ. Learn AWS, explore GenAI with Amazon Bedrock, and launch production projects with student developers.",

  // Bottom Right CTA Action Buttons
  primaryCta: {
    label: "Start Building",
    href: "/contact",
  },
  secondaryCta: {
    label: "View on GitHub",
    href: "https://github.com/WarunaUdara/aws-sbg-official-website",
  },
}

export const NAV_LINKS = [
  { label: "Overview", href: "/" },
  { label: "Workshops & Events", href: "/events" },
  { label: "Student Projects", href: "/projects" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
]
