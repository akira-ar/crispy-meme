import React from "react";

export const Marisa: React.FC<{ speaking: boolean; scale?: number }> = ({
  speaking,
  scale = 1,
}) => {
  return (
    <svg
      width={220 * scale}
      height={280 * scale}
      viewBox="0 0 220 280"
      style={{ filter: speaking ? "drop-shadow(0 0 12px rgba(255,200,0,0.7))" : "none" }}
    >
      {/* 魔女の帽子 */}
      <ellipse cx="110" cy="62" rx="82" ry="20" fill="#1a1a1a"/>
      <polygon points="110,2 68,62 152,62" fill="#222222"/>
      {/* 帽子のリボン */}
      <rect x="68" y="55" width="84" height="14" rx="7" fill="#f0c000"/>
      {/* 髪（金髪） */}
      <ellipse cx="110" cy="130" rx="90" ry="88" fill="#f0c000"/>
      {/* サイドの髪 */}
      <ellipse cx="28" cy="160" rx="22" ry="45" fill="#f0c000"/>
      <ellipse cx="192" cy="160" rx="22" ry="45" fill="#f0c000"/>
      {/* 顔 */}
      <ellipse cx="110" cy="148" rx="76" ry="78" fill="#fde8c8" stroke="#d4a870" strokeWidth="2"/>
      {/* ほっぺ */}
      <ellipse cx="72" cy="160" rx="18" ry="10" fill="#ffb050" opacity="0.5"/>
      <ellipse cx="148" cy="160" rx="18" ry="10" fill="#ffb050" opacity="0.5"/>
      {/* 目（左） */}
      <ellipse cx="82" cy="138" rx="13" ry="15" fill="#fff"/>
      <ellipse cx="82" cy="139" rx="9" ry="11" fill="#228822"/>
      <ellipse cx="82" cy="139" rx="5" ry="6" fill="#111"/>
      <circle cx="78" cy="135" r="3" fill="#fff"/>
      {/* 目（右） */}
      <ellipse cx="138" cy="138" rx="13" ry="15" fill="#fff"/>
      <ellipse cx="138" cy="139" rx="9" ry="11" fill="#228822"/>
      <ellipse cx="138" cy="139" rx="5" ry="6" fill="#111"/>
      <circle cx="134" cy="135" r="3" fill="#fff"/>
      {/* 口 */}
      {speaking ? (
        <ellipse cx="110" cy="171" rx="18" ry="12" fill="#c06060"/>
      ) : (
        <path d="M 90 170 Q 110 183 130 170" stroke="#c06060" strokeWidth="3" fill="none" strokeLinecap="round"/>
      )}
      {/* 鼻 */}
      <ellipse cx="110" cy="160" rx="5" ry="3" fill="#e0a880" opacity="0.7"/>
      {/* 魔女服（黒） */}
      <path d="M 34 218 Q 22 268 12 280 L 208 280 Q 198 268 186 218 Q 163 233 110 236 Q 57 233 34 218 Z" fill="#222"/>
      <path d="M 34 218 Q 57 233 110 236 Q 163 233 186 218 Q 168 213 110 216 Q 52 213 34 218 Z" fill="#f0c000"/>
      <rect x="97" y="216" width="26" height="64" fill="#222"/>
      {/* 名前プレート */}
      <rect x="60" y="255" width="100" height="22" rx="11" fill="#f0c000" opacity="0.9"/>
      <text x="110" y="271" textAnchor="middle" fill="#222" fontSize="13" fontFamily="serif" fontWeight="bold">魔理沙</text>
    </svg>
  );
};
