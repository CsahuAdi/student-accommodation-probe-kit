export default function HouseIllustration({ size = 200 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="196" rx="80" ry="12" fill="#E7DCC8" opacity="0.6" />
      <path d="M40 110 L110 55 L180 110 V180 A8 8 0 0 1 172 188 H48 A8 8 0 0 1 40 180 Z" fill="#F5D3DD" />
      <path d="M28 118 L110 50 L192 118" stroke="#E8734A" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="90" y="140" width="40" height="48" rx="4" fill="#9B7FC7" />
      <circle cx="122" cy="164" r="3" fill="#FBEED9" />
      <rect x="52" y="128" width="30" height="30" rx="4" fill="#BFE3F0" stroke="#FFFDF9" strokeWidth="3" />
      <rect x="138" y="128" width="30" height="30" rx="4" fill="#BFE3F0" stroke="#FFFDF9" strokeWidth="3" />
      <circle cx="164" cy="70" r="14" fill="#FBEAA8" />
      <path d="M60 96 Q66 78 84 76" stroke="#6FAE7D" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="86" cy="74" r="7" fill="#C9E8CE" />
    </svg>
  );
}
