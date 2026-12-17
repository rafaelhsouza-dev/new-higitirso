import { ImageResponse } from "next/og";

export const alt = "Higitirso – Especialistas em higiene profissional";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "white",
          background: "linear-gradient(120deg, #08344d 0%, #0e6a8b 55%, #1d97c1 100%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, fontWeight: 800, letterSpacing: 4 }}>HIGITIRSO</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#7fd0ea", marginBottom: 18 }}>Especialistas em higiene profissional</div>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 800, lineHeight: 1.05, maxWidth: 950 }}>
            Higiene profissional, de Santo Tirso para todo o país.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "rgba(255,255,255,0.8)" }}>+1000 clientes · 2000 m² de armazenagem · Distribuidor oficial DINPQ</div>
      </div>
    ),
    size,
  );
}
