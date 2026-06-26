import { AbsoluteFill, staticFile } from "remotion";

type Speaker = "TAKA" | "YOSHI";

type CharacterLayerProps = {
  activeSpeaker?: Speaker;
};

export const CharacterLayer: React.FC<CharacterLayerProps> = ({
  activeSpeaker,
}) => {
  const takaIsActive = activeSpeaker === "TAKA";
  const yoshiIsActive = activeSpeaker === "YOSHI";
  const noOneIsActive = !activeSpeaker;

  const activeFilter =
    "drop-shadow(0 18px 28px rgba(0, 0, 0, 0.22)) saturate(0.95) brightness(1)";

  const inactiveFilter =
    "drop-shadow(0 18px 28px rgba(0, 0, 0, 0.18)) saturate(0.75) brightness(0.75)";

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 1,
      }}
    >
      {/* TAKA：左端 */}
      <img
        src={staticFile("images/TAKA.png")}
        style={{
          position: "absolute",
          left: -110,
          bottom: 0,
          height: 690,
          opacity: 1,
          filter: noOneIsActive || takaIsActive ? activeFilter : inactiveFilter,
        }}
      />

      {/* YOSHI：右端 */}
      <img
        src={staticFile("images/YOSHI.png")}
        style={{
          position: "absolute",
          right: -110,
          bottom: -80,
          height: 640,
          opacity: 1,
          filter: noOneIsActive || yoshiIsActive ? activeFilter : inactiveFilter,
        }}
      />
    </AbsoluteFill>
  );
};