import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface SubtitleProps {
  text: string;
  speaker: "reimu" | "marisa" | "both";
  startFrame: number;
}

const SPEAKER_COLORS = {
  reimu: { bg: "rgba(180,20,20,0.88)", name: "霊夢", accent: "#ff6060" },
  marisa: { bg: "rgba(160,120,0,0.88)", name: "魔理沙", accent: "#ffe040" },
  both: { bg: "rgba(30,30,80,0.88)", name: "霊夢＆魔理沙", accent: "#a0a0ff" },
};

export const Subtitle: React.FC<SubtitleProps> = ({ text, speaker, startFrame }) => {
  const frame = useCurrentFrame();
  const elapsed = frame - startFrame;
  const opacity = interpolate(elapsed, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const { bg, name, accent } = SPEAKER_COLORS[speaker];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 40,
        left: 80,
        right: 80,
        opacity,
      }}
    >
      {/* 話者名 */}
      <div
        style={{
          display: "inline-block",
          background: bg,
          color: accent,
          padding: "4px 18px",
          borderRadius: "8px 8px 0 0",
          fontSize: 22,
          fontWeight: "bold",
          fontFamily: "'IPAGothic', 'WenQuanYi Zen Hei', sans-serif",
          marginBottom: -1,
          border: `2px solid ${accent}`,
          borderBottom: "none",
        }}
      >
        {name}
      </div>
      {/* テキストボックス */}
      <div
        style={{
          background: bg,
          border: `2px solid ${accent}`,
          borderRadius: "0 8px 8px 8px",
          padding: "14px 24px",
        }}
      >
        <span
          style={{
            color: "#fff",
            fontSize: 34,
            fontWeight: "bold",
            fontFamily: "'IPAGothic', 'WenQuanYi Zen Hei', sans-serif",
            textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
            letterSpacing: 2,
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
