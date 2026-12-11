// "How it works" steps for professionals (solo pros and suite owners).
// Shown when the "For professionals" toggle is selected in components/home/booking-steps.tsx.

export type Step = {
  title: string;
  text: string;
  /** SVG path (24 × 24 viewBox) */
  icon: string;
  /** File in /public/screens shown in the phone for this step */
  screen: string;
  alt: string;
};

export const ICONS = {
  salon: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6",
  scissors: "M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  card: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM2 10h20M6 15h4",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  cal: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5",
  chart: "M3 20h18M6 16v-5M11 16V7M16 16v-8",
} as const;

export const PROFESSIONAL_HEADING = {
  titleStart: "Grow in",
  sub: "Manage clients, bookings and payments with ease, all in one app.",
};

export const PROFESSIONAL_STEPS: Step[] = [
  {
    title: "Create your profile",
    text: "Showcase your services, portfolio and availability to attract clients.",
    icon: ICONS.user,
    screen: "CreateMarketplace.webp",
    alt: "Booqly app: create your marketplace profile",
  },
  {
    title: "Set your services",
    text: "Add pricing, service details and durations that fit your business.",
    icon: ICONS.scissors,
    screen: "ServicesView.webp",
    alt: "Booqly app: set your services",
  },
  {
    title: "Manage your calendar",
    text: "Control your availability and approve bookings with just a tap.",
    icon: ICONS.cal,
    screen: "CalendarReschedule.webp",
    alt: "Booqly app: your calendar of appointments",
  },
  {
    title: "Get paid your way",
    text: "Choose secure in-app payments or connect a third party. You decide.",
    icon: ICONS.card,
    screen: "TipsAnalytics.webp",
    alt: "Booqly app: earnings and tips analytics",
  },
  {
    title: "Share your review",
    text: "Review clients after appointments and build trusted relationships.",
    icon: ICONS.star,
    screen: "RateClientPopup.webp",
    alt: "Booqly app: review your client",
  },
];
