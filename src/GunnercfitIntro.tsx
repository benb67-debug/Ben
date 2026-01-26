import { AbsoluteFill } from "remotion";

export const GunnercfitIntro: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0a0a0b 0%, #1a1a1e 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: 120,
          fontWeight: 800,
          color: "#fafafa",
          letterSpacing: "-0.03em",
        }}
      >
        Gunnerc<span style={{ color: "#22c55e" }}>fit</span>
      </h1>
    </AbsoluteFill>
  );
};
