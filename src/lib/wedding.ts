export const wedding = {
  bride: {
    firstName: "Navya",
    initial: "N",
  },
  groom: {
    firstName: "Sagar",
    initial: "S",
  },
  engagement: {
    label: "Engagement",
    /** Local calendar date for the ceremony day */
    date: "2027-01-31",
    displayDate: "31 January 2027",
    isoStart: "2027-01-31T00:00:00+05:30",
  },
  copy: {
    eyebrow: "Together with their families",
    headline: "Navya & Sagar",
    supporting: "Join us as we celebrate our engagement.",
    countdownNote: "until we are engaged",
  },
  hero: {
    src: "/images/navya-sagar-hero.jpg",
    alt: "Navya and Sagar together",
  },
} as const;

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
};

export function getCountdownParts(
  targetIso: string,
  now = Date.now(),
): CountdownParts {
  const totalMs = Math.max(0, new Date(targetIso).getTime() - now);
  const days = Math.floor(totalMs / 86_400_000);
  const hours = Math.floor((totalMs / 3_600_000) % 24);
  const minutes = Math.floor((totalMs / 60_000) % 60);
  const seconds = Math.floor((totalMs / 1000) % 60);
  return { days, hours, minutes, seconds, totalMs };
}
