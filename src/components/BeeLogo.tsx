"use client";

import { useId } from "react";

export default function BeeLogo({ className = "w-10 h-10" }: { className?: string }) {
  const id = useId();
  const patternId = `beeStripes-${id}`;

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="32" cy="38" rx="18" ry="14" fill="#F4A024" />
      <ellipse cx="32" cy="38" rx="18" ry="14" fill={`url(#${patternId})`} />
      <ellipse cx="32" cy="24" rx="12" ry="11" fill="#FFD666" />
      <ellipse cx="26" cy="22" rx="3" ry="3.5" fill="#2D5A27" />
      <ellipse cx="38" cy="22" rx="3" ry="3.5" fill="#2D5A27" />
      <path
        d="M24 18C22 10 18 6 14 8C16 4 22 4 26 10"
        stroke="#FFD666"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M40 18C42 10 46 6 50 8C48 4 42 4 38 10"
        stroke="#FFD666"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M20 38C14 44 10 52 8 58"
        stroke="#A8C5A0"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M44 38C50 44 54 52 56 58"
        stroke="#A8C5A0"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <defs>
        <pattern id={patternId} patternUnits="userSpaceOnUse" width="8" height="28">
          <rect x="0" y="0" width="8" height="5" fill="#2D5A27" opacity="0.85" />
          <rect x="0" y="10" width="8" height="5" fill="#2D5A27" opacity="0.85" />
          <rect x="0" y="20" width="8" height="5" fill="#2D5A27" opacity="0.85" />
        </pattern>
      </defs>
    </svg>
  );
}
