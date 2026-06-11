import React from "react";
import { Composition } from "remotion";
import { YukkuriVideo } from "./YukkuriVideo";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="YukkuriVideo"
    component={YukkuriVideo}
    durationInFrames={300}
    fps={30}
    width={1280}
    height={720}
  />
);
