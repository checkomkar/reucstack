import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const bar = (width: number, background: string) => <div style={{ width, height: 22, borderRadius: 11, background }} />;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#1558d6", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, paddingLeft: 36 }}>
        {bar(80, "#ffffff")}
        {bar(108, "#9cc7ff")}
        {bar(58, "#ffffff")}
      </div>
    ),
    size,
  );
}
