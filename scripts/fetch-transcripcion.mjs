// Descarga la transcripción automática (ASR) del video y la guarda en
// transcripcion/01-asr.md. No usa dependencias externas: solo Node >= 18.
//
// Uso: node scripts/fetch-transcripcion.mjs
//
// Nota: el texto automático contiene errores, sobre todo en las fórmulas.
// La versión corregida se escribe a mano en transcripcion/02-revisada.md.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const VIDEO_ID = "YghBJcxkhPY";
const OUT = resolve("transcripcion/01-asr.md");

const URL = `https://www.youtube.com/watch?v=${VIDEO_ID}&hl=es`;
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

async function fetchText(url, init = {}) {
  const res = await fetch(url, {
    ...init,
    headers: {
      "user-agent": USER_AGENT,
      "accept-language": "es-ES,es;q=0.9,en;q=0.8",
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} al pedir ${url}`);
  return res.text();
}

async function fetchJson(url, init = {}) {
  const text = await fetchText(url, init);
  return JSON.parse(text);
}

function firstMatch(text, regex) {
  return text.match(regex)?.[1] ?? "";
}

async function main() {
  const html = await fetchText(URL);
  const apiKey = firstMatch(html, /"INNERTUBE_API_KEY":"([^"]+)"/);
  if (!apiKey) throw new Error("No se encontró INNERTUBE_API_KEY en la página.");

  const playerBody = {
    context: {
      client: {
        clientName: "IOS",
        clientVersion: "20.10.4",
        hl: "es",
        gl: "ES",
      },
    },
    videoId: VIDEO_ID,
    contentCheckOk: true,
    racyCheckOk: true,
  };

  const player = await fetchJson(
    `https://www.youtube.com/youtubei/v1/player?key=${apiKey}&prettyPrint=false`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(playerBody),
    },
  );

  const details = player.videoDetails ?? {};
  const title = details.title ?? firstMatch(html, /<meta name="title" content="([^"]*)"/);
  const author = details.author ?? "Derivando";
  const length = Number(details.lengthSeconds ?? 0);
  const description = details.shortDescription ?? "";

  const tracks =
    player.captions?.playerCaptionsTracklistRenderer?.captionTracks ?? [];
  if (tracks.length === 0) {
    throw new Error("El video no tiene pistas de subtítulos disponibles.");
  }

  const track = tracks.find((t) => t.languageCode === "es") ?? tracks[0];
  const captions = await fetchJson(`${track.baseUrl}&fmt=json3`);

  const lines = [];
  for (const event of captions.events ?? []) {
    if (!event.segs) continue;
    const text = event.segs
      .map((seg) => seg.utf8 ?? "")
      .join("")
      .replace(/\n/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!text) continue;

    const totalSeconds = Math.round((event.tStartMs ?? 0) / 1000);
    const mm = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const ss = String(totalSeconds % 60).padStart(2, "0");
    lines.push(`[${mm}:${ss}] ${text}`);
  }

  if (lines.length === 0) {
    throw new Error("La pista de subtítulos llegó vacía.");
  }

  const duration =
    length > 0
      ? `${Math.floor(length / 60)}:${String(length % 60).padStart(2, "0")}`
      : "?";

  const header = `# Transcripción automática (ASR) — ${title}

> **Estado:** texto generado automáticamente por YouTube. No editar a mano.
> **Video:** ${URL}
> **Canal:** ${author}
> **Duración:** ${duration}
> **Idioma:** ${track.languageCode} (${track.kind === "asr" ? "generado automáticamente" : "manual"})
> **Método:** \`node scripts/fetch-transcripcion.mjs\` (YouTube Innertube, cliente IOS, formato json3).
>
> El ASR confunde números, nombres y fórmulas. La versión limpia y corregida está en
> \`transcripcion/02-revisada.md\`. Este archivo se conserva como evidencia literal.

## Descripción original

${description || "(sin descripción)"}

## Transcripción

`;

  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, header + lines.join("\n") + "\n", "utf8");
  console.log(`OK: ${lines.length} segmentos guardados en ${OUT}`);
}

main().catch((error) => {
  console.error("No se pudo descargar la transcripción:");
  console.error(error);
  process.exitCode = 1;
});
