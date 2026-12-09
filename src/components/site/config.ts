export const KEZPOS = {
  version: "v1.5.1",
  email: "support@kezpos.co.ke",
  whatsapp: "254745105755",
  // Usernames only, no @ and no link. Leave "" to hide an icon.
  social: {
    tiktok: "kez.pos",
    instagram: "kezpos",
  },
  plans: [
    { name: "1 month", months: 1, price: 750 },
    { name: "3 months", months: 3, price: 1700 },
    { name: "12 months", months: 12, price: 6500 },
  ],
  downloads: [
    {
      platform: "Android",
      label: "Download APK",
      url: "https://github.com/KezPos/KezPos/releases/download/v1.5.1/KezPos-v1.5.1.apk",
      size: "40 MB",
      requirement: "Android 8+",
    },
    {
      platform: "Windows",
      label: "Download for Windows",
      url: "https://github.com/KezPos/KezPos/releases/download/v1.5.1/KezPos-v1.5.1-setup.exe",
      size: "36 MB",
      requirement: "Windows",
    },
  ],
} as const;

export function socialLinks() {
  const { tiktok, instagram } = KEZPOS.social;
  const links: { id: "tiktok" | "instagram"; label: string; url: string }[] =
    [];
  if (tiktok)
    links.push({
      id: "tiktok",
      label: "TikTok",
      url: `https://www.tiktok.com/@${tiktok}`,
    });
  if (instagram)
    links.push({
      id: "instagram",
      label: "Instagram",
      url: `https://www.instagram.com/${instagram}`,
    });
  return links;
}

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
