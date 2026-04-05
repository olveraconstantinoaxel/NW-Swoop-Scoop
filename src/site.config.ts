/** Central business copy & data — edit here as the site grows */

export type NavItem = {
  href: string;
  label: string;
  cta?: boolean;
};

/** ZIPs where we currently offer service (5 digits, Oregon Portland metro 972xx) */
export const servicedZipCodes = [
  "97214",
  "97229",
  "97220",
  "97230",
] as const;

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

export type Review = {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  date: string;
};

export const siteConfig = {
  name: "NW Swoop Scoop",
  tagline: "Pet waste removal · Portland, Oregon",
  description:
    "NW Swoop Scoop — friendly pet waste removal for Portland, OR. Eco-minded, reliable yard cleanup. Call 971-413-0497.",
  phoneDisplay: "971-413-0497",
  phoneTel: "+19714130497",
  /** Contact form submissions (FormSubmit) */
  contactEmail: "olveraconstantinoaxel@gmail.com",
  addressLine: "Portland, OR 97214",
  /** Logo path under public/images/ (PNG or SVG) */
  logoSrc: "/images/logo.png",
  /** Background video: place your MP4 file here (see public/videos/LEEME.txt) */
  heroVideoSrc: "/videos/hero-background.mp4",
  /** Optional poster image while video loads (add file to public/images/) */
  heroVideoPoster: "/images/hero-video-poster.jpg",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#why-us", label: "Why us" },
    { href: "#gallery", label: "Gallery" },
    { href: "#reviews", label: "Reviews" },
    { href: "#eco", label: "Planet" },
    { href: "#area", label: "Check ZIP" },
    { href: "#contact", label: "Contact", cta: true },
  ] satisfies NavItem[],

  /** Photos via Unsplash (free to use); swap for your own shots anytime */
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=900&q=82",
      alt: "Golden retriever on a lush green lawn in a residential backyard",
      caption:
        "The kind of yard you actually want to walk on barefoot—after we’ve been through.",
    },
    {
      src: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=82",
      alt: "Happy dog sitting in bright green grass",
      caption: "Happy pups, happy humans—we’re dog people first.",
    },
    {
      src: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=82",
      alt: "Dog on a leash during a walk through the neighborhood",
      caption:
        "Same sidewalks and side yards you use daily—we’re just keeping them scoop-clean.",
    },
    {
      src: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=82",
      alt: "Two dogs running together on grass",
      caption:
        "Busy dogs mean busy yards. We stay on top of it so you don’t have to.",
    },
    {
      src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=82",
      alt: "Sunlight through tall trees in a green Pacific Northwest forest",
      caption:
        "Portland’s big on green space—we haul waste responsibly so it stays that way.",
    },
    {
      src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=82",
      alt: "Modern home with green lawn and landscaped yard",
      caption:
        "Residential routes across the metro—your curb appeal stays intact.",
    },
  ] satisfies GalleryItem[],

  /** Sample-style testimonials — replace with real Google/review quotes when you have them */
  reviews: [
    {
      id: "r1",
      name: "Marcus T.",
      location: "Laurelhurst",
      rating: 5,
      date: "March 2026",
      text: "I was skeptical because we’ve had flaky help before. These folks text when they’re close, the gate was latched exactly how we left it, and my wife actually noticed the yard before I said anything. Worth every penny.",
    },
    {
      id: "r2",
      name: "Jen K.",
      location: "Beaumont-Wilshire",
      rating: 5,
      date: "February 2026",
      text: "Two big dogs = a lot of… output. I work weird hours and they’ve been flexible without making me feel guilty. Super chill humans, not salesy at all.",
    },
    {
      id: "r3",
      name: "Elena R.",
      location: "St. Johns",
      rating: 5,
      date: "January 2026",
      text: "Called after a bad experience elsewhere. Got a straightforward quote on the phone, no upsell. Yard’s been consistently clean for two months now.",
    },
    {
      id: "r4",
      name: "David & Priya M.",
      location: "Roseway",
      rating: 5,
      date: "December 2025",
      text: "We share a tiny yard with neighbors downstairs — odor mattered. They’re quick, discreet, and our downstairs neighbor actually thanked us. Didn’t expect that.",
    },
    {
      id: "r5",
      name: "Chris P.",
      location: "Montavilla",
      rating: 4,
      date: "November 2025",
      text: "Only giving 4 stars because I wish I’d found them sooner. Communication’s clear, pricing didn’t creep. Will renew.",
    },
  ] satisfies Review[],
};
