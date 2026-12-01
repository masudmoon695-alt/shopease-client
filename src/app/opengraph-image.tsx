import { ImageResponse } from "next/og";

export const metadata = {
  title: "ShopEase — Genuine PC Parts & Laptops",
  description:
    "Genuine product, official warranty, fast delivery across Bangladesh.",
};

export default function OgImage() {
  return new ImageResponse(
    (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
      >
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0B0F1A" />
            <stop offset="1" stopColor="#111827" />
          </linearGradient>
          <linearGradient id="brand" x1="0" y1="0" x2="330" y2="330" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366F1" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#bg)" />
        <circle cx="1080" cy="90" r="260" fill="#6366F1" opacity="0.18" />
        <circle cx="140" cy="560" r="220" fill="#06B6D4" opacity="0.14" />
        <rect x="90" y="110" width="330" height="330" rx="80" fill="url(#brand)" />
        <path
          d="M90 200h220v60a45 45 0 0 1-45 45h-130a45 45 0 0 1-45-45v-60z"
          fill="#FFFFFF"
          opacity="0.95"
        />
        <path
          d="M90 200v-52c0-28 36-44 58-32v40c0 16 26 26 58 40v52"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>
    ),
    { width: 1200, height: 630 },
  );
}
