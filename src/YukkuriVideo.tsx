import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Reimu } from "./components/Reimu";
import { Marisa } from "./components/Marisa";
import { Subtitle } from "./components/Subtitle";

const FPS = 30;
// タイムライン（フレーム単位）
const SCENE1_START = 0;           // 霊夢: 0s
const SCENE2_START = 3.5 * FPS;  // 魔理沙: 3.5s
const SCENE3_START = 7.5 * FPS;  // 両方: 7.5s
const TOTAL = 10 * FPS;          // 10s

function useBounce(speaking: boolean): number {
  const frame = useCurrentFrame();
  if (!speaking) return 0;
  return Math.sin(frame * 0.4) * 6;
}

const Background: React.FC = () => (
  <AbsoluteFill>
    <svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b8e4ff"/>
          <stop offset="60%" stopColor="#e8f8ff"/>
          <stop offset="100%" stopColor="#f0f8e8"/>
        </linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8e8a0"/>
          <stop offset="100%" stopColor="#90c860"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#sky)"/>
      <rect y="560" width="1280" height="160" fill="url(#ground)"/>
      {/* 雲 */}
      <ellipse cx="200" cy="100" rx="120" ry="40" fill="white" opacity="0.8"/>
      <ellipse cx="240" cy="90" rx="80" ry="35" fill="white" opacity="0.9"/>
      <ellipse cx="160" cy="95" rx="70" ry="30" fill="white" opacity="0.85"/>
      <ellipse cx="900" cy="130" rx="100" ry="35" fill="white" opacity="0.75"/>
      <ellipse cx="940" cy="120" rx="70" ry="30" fill="white" opacity="0.85"/>
      {/* タイトルバナー */}
      <rect x="340" y="18" width="600" height="60" rx="30" fill="rgba(30,30,80,0.75)"/>
      <text x="640" y="58" textAnchor="middle" fill="#ffe080" fontSize="28"
        fontFamily="serif" fontWeight="bold">
        ゆっくり解説　～プログラミング入門～
      </text>
    </svg>
  </AbsoluteFill>
);

export const YukkuriVideo: React.FC = () => {
  const frame = useCurrentFrame();

  const scene1 = frame >= SCENE1_START && frame < SCENE2_START;
  const scene2 = frame >= SCENE2_START && frame < SCENE3_START;
  const scene3 = frame >= SCENE3_START;

  const reimuSpeaking = scene1 || scene3;
  const marisaSpeaking = scene2 || scene3;

  // キャラの出現アニメーション
  const reimuSlide = interpolate(frame, [0, 15], [-260, 0], { extrapolateRight: "clamp" });
  const marisaSlide = interpolate(frame, [SCENE2_START, SCENE2_START + 15], [260, 0], { extrapolateRight: "clamp" });

  // 喋り中の揺れ
  const reimuBounce = reimuSpeaking ? Math.sin(frame * 0.45) * 7 : 0;
  const marisaBounce = marisaSpeaking ? Math.sin(frame * 0.45 + 1) * 7 : 0;

  return (
    <AbsoluteFill>
      <Background />

      {/* 音声 */}
      <Audio src={staticFile("reimu1.wav")} startFrom={0} />
      <Audio src={staticFile("marisa1.wav")} startFrom={SCENE2_START} />
      <Audio src={staticFile("both1.wav")} startFrom={SCENE3_START} />

      {/* 霊夢（左） */}
      <AbsoluteFill
        style={{
          left: reimuSlide,
          bottom: 80,
          top: "auto",
          width: 280,
          height: 340,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          transform: `translateY(${reimuBounce}px)`,
        }}
      >
        <Reimu speaking={reimuSpeaking} scale={1.2} />
      </AbsoluteFill>

      {/* 魔理沙（右） */}
      {frame >= SCENE2_START && (
        <AbsoluteFill
          style={{
            right: marisaSlide > 0 ? -marisaSlide : 0,
            left: "auto",
            bottom: 80,
            top: "auto",
            width: 280,
            height: 340,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            transform: `translateY(${marisaBounce}px)`,
          }}
        >
          <Marisa speaking={marisaSpeaking} scale={1.2} />
        </AbsoluteFill>
      )}

      {/* 字幕 */}
      {scene1 && (
        <Subtitle
          text="ゆっくりしていってね！"
          speaker="reimu"
          startFrame={SCENE1_START}
        />
      )}
      {scene2 && (
        <Subtitle
          text="今日はプログラミングについて解説するぜ！"
          speaker="marisa"
          startFrame={SCENE2_START}
        />
      )}
      {scene3 && (
        <Subtitle
          text="よろしくね！"
          speaker="both"
          startFrame={SCENE3_START}
        />
      )}
    </AbsoluteFill>
  );
};
