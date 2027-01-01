import { ImageResponse } from "next/og";

export const runtime = "edge";

// Image de partage « Mon score » : aucune donnée personnelle, seulement des chiffres anonymes.
const nb = (v: string | null, max: number) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const score = nb(q.get("s"), 100);
  const urgent = nb(q.get("u"), 9);
  const opti = nb(q.get("o"), 9);
  const ok = nb(q.get("k"), 9);
  const priorite = (q.get("p") ?? "").slice(0, 28);
  const segments = [
    ...Array(urgent).fill("#D2554B"),
    ...Array(opti).fill("#E0A526"),
    ...Array(ok).fill("#2E9E78"),
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: "#0E3B32", padding: 90, color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700, color: "#4CC9A0" }}>avenlib.fr</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 44, color: "#9FE1CB" }}>Mon score de protection d&apos;indépendant</div>
          <div style={{ display: "flex", alignItems: "flex-end", marginTop: 10 }}>
            <div style={{ display: "flex", fontSize: 330, fontWeight: 800, lineHeight: 1 }}>{score}</div>
            <div style={{ display: "flex", fontSize: 80, color: "#9FE1CB", marginBottom: 40, marginLeft: 16 }}>/100</div>
          </div>
          <div style={{ display: "flex", marginTop: 40 }}>
            {segments.map((c, i) => (
              <div key={i} style={{ display: "flex", flex: 1, height: 22, borderRadius: 11, backgroundColor: c, marginRight: i < segments.length - 1 ? 8 : 0 }} />
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 38, color: "#CFEFE3" }}>
            {`${urgent} urgent${urgent > 1 ? "s" : ""} · ${opti} à optimiser · ${ok} en ordre`}
          </div>
          {priorite && (
            <div style={{ display: "flex", marginTop: 16, fontSize: 38, color: "#F6D66B" }}>{`À traiter en premier : ${priorite}`}</div>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 54, fontWeight: 700 }}>Et toi, où en es-tu ?</div>
          <div style={{ display: "flex", marginTop: 10, fontSize: 38, color: "#9FE1CB" }}>Bilan gratuit en 3 minutes sur avenlib.fr</div>
        </div>
      </div>
    ),
    { width: 1080, height: 1350 },
  );
}
