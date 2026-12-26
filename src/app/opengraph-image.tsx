import { ImageResponse } from "next/og";

export const alt = "ReucStack: we run your interviews, you make the hire";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  // Two waiting candidates, then two scored reports: the home page graphic, standing still.
  const cards = [[0, 0, 0], [0, 0, 0], [100, 80, 80], [80, 100, 60]].map((scores, i) => (
    <div key={i} style={{ width: 252, height: 150, borderRadius: 18, padding: 26, display: "flex", flexDirection: "column", justifyContent: "space-between", background: i > 1 ? "#ffffff" : "rgba(255,255,255,0.45)" }}>
      {scores.map((n, j) => (
        <div key={j} style={{ display: "flex", width: 200, height: 14, borderRadius: 7, background: "#d5e7fd" }}>
          <div style={{ width: n * 2, height: 14, borderRadius: 7, background: i === 2 && j === 0 ? "#ffc91f" : "#1558d6" }} />
        </div>
      ))}
    </div>
  ));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #f8fbff, #b5d6fd)", color: "#0d2342", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        <div style={{ fontSize: 34, display: "flex" }}>ReucStack</div>
        <div style={{ fontSize: 88, lineHeight: 1.05, letterSpacing: -3, display: "flex", flexDirection: "column" }}>
          <span>We run your interviews.</span>
          <span>You make the hire.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>{cards}</div>
      </div>
    ),
    size,
  );
}
