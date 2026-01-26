import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Sequence, Easing } from "remotion";

const Logo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <h1
      style={{
        fontSize: 140,
        fontWeight: 800,
        color: "#fafafa",
        letterSpacing: "-0.03em",
        transform: `scale(${scale})`,
        opacity,
        margin: 0,
      }}
    >
      Gunnerc<span style={{ color: "#22c55e" }}>fit</span>
    </h1>
  );
};

const Tagline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideUp = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const translateY = interpolate(slideUp, [0, 1], [40, 0]);
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <p
      style={{
        fontSize: 36,
        fontWeight: 500,
        color: "#a1a1aa",
        letterSpacing: "-0.01em",
        transform: `translateY(${translateY}px)`,
        opacity,
        margin: 0,
        marginTop: 24,
      }}
    >
      Fuel Your Fitness Journey
    </p>
  );
};

const MealSystemBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: "rgba(34, 197, 94, 0.15)",
        border: "1px solid rgba(34, 197, 94, 0.3)",
        padding: "12px 24px",
        borderRadius: 100,
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      <span style={{ fontSize: 28 }}>🍽️</span>
      <span
        style={{
          fontSize: 24,
          fontWeight: 600,
          color: "#22c55e",
        }}
      >
        Meal System
      </span>
    </div>
  );
};

const FeatureList: React.FC = () => {
  const frame = useCurrentFrame();
  const features = ["Custom Meal Plans", "Macro Tracking", "Smart Grocery Lists"];

  return (
    <div
      style={{
        display: "flex",
        gap: 40,
        marginTop: 60,
      }}
    >
      {features.map((feature, i) => {
        const delay = i * 8;
        const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const translateY = interpolate(frame, [delay, delay + 15], [20, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={feature}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              opacity,
              transform: `translateY(${translateY}px)`,
            }}
          >
            <span style={{ color: "#22c55e", fontSize: 24 }}>✓</span>
            <span
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: "#fafafa",
              }}
            >
              {feature}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const GlowOrb: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.05) * 0.1 + 1;

  return (
    <div
      style={{
        position: "absolute",
        width: 600,
        height: 600,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(34, 197, 94, 0.2) 0%, transparent 70%)",
        transform: `scale(${pulse})`,
        pointerEvents: "none",
      }}
    />
  );
};

export const GunnercfitIntro: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0a0a0b 0%, #111113 50%, #0a0a0b 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <GlowOrb />

      <Sequence from={0}>
        <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <Logo />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={20}>
        <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginTop: 100 }}>
          <Tagline />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={50}>
        <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginTop: 220 }}>
          <MealSystemBadge />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={80}>
        <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginTop: 340 }}>
          <FeatureList />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
