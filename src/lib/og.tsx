import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

async function loadFonts() {
  "use cache";
  const load = async (name: string) => {
    const buf = await readFile(join(process.cwd(), "src/assets/fonts", name));
    return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
  };
  return Promise.all([
    load("fraunces-latin-500-normal.woff"),
    load("geist-mono-latin-400-normal.woff"),
  ]);
}

export async function renderOg({
  eyebrow,
  title,
  footer,
}: {
  eyebrow: string;
  title: string;
  footer: string;
}) {
  const [fraunces, mono] = await loadFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#1d1a16",
          color: "#ede6da",
          fontFamily: "Fraunces",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#9a917f",
            fontFamily: "Geist Mono",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 50 ? 64 : 84,
            lineHeight: 1.1,
            letterSpacing: -2,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 40,
            fontSize: 28,
            color: "#d9774a",
            fontFamily: "Geist Mono",
          }}
        >
          <span style={{ display: "flex", flexShrink: 1 }}>{footer}</span>
          <span
            style={{ display: "flex", flexShrink: 0, fontSize: 22, color: "#9a917f" }}
          >
            manisha-bose-portfolio.vercel.app
          </span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Fraunces", data: fraunces, weight: 500, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
