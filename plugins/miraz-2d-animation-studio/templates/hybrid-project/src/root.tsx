import React from "react";
import { Composition } from "remotion";
import { Main } from "./video/Main";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Main"
    component={Main}
    durationInFrames={24 * 10}
    fps={24}
    width={1920}
    height={1080}
  />
);
