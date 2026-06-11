import React from "react";

export const Reimu: React.FC<{ speaking: boolean; scale?: number }> = ({
  speaking,
  scale = 1,
}) => {
  const bounce = speaking ? "yukkuri-bounce" : "";
  return (
    <svg
      width={220 * scale}
      height={280 * scale}
      viewBox="0 0 220 280"
      className={bounce}
      style={{ filter: speaking ? "drop-shadow(0 0 12px rgba(220,50,50,0.7))" : "none" }}
    >
      {/* 髪（黒） */}
      <ellipse cx="110" cy="120" rx="90" ry="95" fill="#2a1a0a" />
      {/* お団子（左） */}
      <ellipse cx="42" cy="65" rx="28" ry="28" fill="#2a1a0a" stroke="#1a0a00" strokeWidth="2"/>
      {/* お団子（右） */}
      <ellipse cx="178" cy="65" rx="28" ry="28" fill="#2a1a0a" stroke="#1a0a00" strokeWidth="2"/>
      {/* リボン（左） */}
      <polygon points="30,52 55,65 30,78" fill="#e02020" />
      <polygon points="54,52 30,65 54,78" fill="#e02020" />
      <circle cx="42" cy="65" r="8" fill="#ff3030" />
      {/* リボン（右） */}
      <polygon points="166,52 191,65 166,78" fill="#e02020" />
      <polygon points="190,52 166,65 190,78" fill="#e02020" />
      <circle cx="178" cy="65" r="8" fill="#ff3030" />
      {/* 顔 */}
      <ellipse cx="110" cy="150" rx="78" ry="82" fill="#fde8c8" stroke="#d4a870" strokeWidth="2"/>
      {/* ほっぺ */}
      <ellipse cx="72" cy="163" rx="18" ry="10" fill="#ffb0b0" opacity="0.6"/>
      <ellipse cx="148" cy="163" rx="18" ry="10" fill="#ffb0b0" opacity="0.6"/>
      {/* 目（左） */}
      <ellipse cx="82" cy="140" rx="13" ry="15" fill="#fff"/>
      <ellipse cx="82" cy="141" rx="9" ry="11" fill="#3030cc"/>
      <ellipse cx="82" cy="141" rx="5" ry="6" fill="#111"/>
      <circle cx="78" cy="137" r="3" fill="#fff"/>
      {/* 目（右） */}
      <ellipse cx="138" cy="140" rx="13" ry="15" fill="#fff"/>
      <ellipse cx="138" cy="141" rx="9" ry="11" fill="#3030cc"/>
      <ellipse cx="138" cy="141" rx="5" ry="6" fill="#111"/>
      <circle cx="134" cy="137" r="3" fill="#fff"/>
      {/* 口 */}
      {speaking ? (
        <ellipse cx="110" cy="173" rx="18" ry="12" fill="#c06060"/>
      ) : (
        <path d="M 92 172 Q 110 183 128 172" stroke="#c06060" strokeWidth="3" fill="none" strokeLinecap="round"/>
      )}
      {/* 鼻 */}
      <ellipse cx="110" cy="162" rx="5" ry="3" fill="#e0a880" opacity="0.7"/>
      {/* 巫女服（赤白） */}
      <path d="M 32 220 Q 20 270 10 280 L 210 280 Q 200 270 188 220 Q 165 235 110 238 Q 55 235 32 220 Z" fill="#ffffff"/>
      <path d="M 32 220 Q 55 235 110 238 Q 165 235 188 220 Q 170 215 110 218 Q 50 215 32 220 Z" fill="#e02020"/>
      <rect x="95" y="218" width="30" height="62" fill="#ffffff"/>
      {/* 名前プレート */}
      <rect x="60" y="255" width="100" height="22" rx="11" fill="#e02020" opacity="0.85"/>
      <text x="110" y="271" textAnchor="middle" fill="#fff" fontSize="13" fontFamily="serif" fontWeight="bold">霊夢</text>
    </svg>
  );
};
