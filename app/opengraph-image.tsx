import { ImageResponse } from "next/og";

export const alt = "AfricaPEP: open-source PEP screening for Africa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Counts that hold whatever matcher version the API runs. The precision and
// recall figures live in the README, beside the code they describe.
const FIGURES = [
  { value: "48,000+", label: "profiles" },
  { value: "54", label: "African countries" },
  { value: "298", label: "scored name pairs, published" },
];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f9fafb", color: "#111827", padding: 72 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 28, color: "#047857" }}>Open-source entity resolution and screening data</div>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, marginTop: 12 }}>AfricaPEP</div>
          <div style={{ display: "flex", fontSize: 32, color: "#4b5563", marginTop: 16, maxWidth: 980, lineHeight: 1.35 }}>
            Politically exposed persons across Africa, with a name matcher measured on 298 adversarial name pairs.
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: 64 }}>
            {FIGURES.map((f) => (
              <div key={f.label} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", fontSize: 64, fontWeight: 700 }}>{f.value}</div>
                <div style={{ display: "flex", fontSize: 24, color: "#6b7280" }}>{f.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#9ca3af", marginTop: 32, borderTop: "2px solid #e5e7eb", paddingTop: 18 }}>
            <div style={{ display: "flex" }}>Data from Wikidata, MIT licence</div>
            <div style={{ display: "flex" }}>Patrick Attankurugu</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
