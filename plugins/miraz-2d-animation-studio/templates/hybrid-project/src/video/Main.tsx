import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18, 220, 239], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#101522", justifyContent: "center", alignItems: "center" }}>
      <div style={{ color: "white", fontSize: 72, fontFamily: "Arial", opacity }}>
        MIRAZ ANIMATION STUDIO
      </div>
      <div style={{ position: "absolute", bottom: 80, color: "#9ca3af", fontSize: 24 }}>
        Replace this starter composition with your scenes.
      </div>
    </AbsoluteFill>
  );
};
