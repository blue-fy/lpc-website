import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createReadStream, existsSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(import.meta.dirname);
const port = Number(process.env.PORT || 4173);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host}`);

    if (url.pathname === "/api/youtube/latest") {
      const channelUrl = url.searchParams.get("channelUrl");
      const handle = url.searchParams.get("handle");
      const result = await resolveLatestYouTubeVideo(channelUrl, handle);
      sendJson(response, 200, result);
      return;
    }

    await serveStatic(url.pathname, response);
  } catch (error) {
    sendJson(response, 500, { error: error.message || "Server error" });
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Preview started: http://127.0.0.1:${port}/`);
});

async function resolveLatestYouTubeVideo(channelUrl, handle) {
  const baseUrl = normalizeChannelUrl(channelUrl, handle);
  const live = await findFirstVideo(`${baseUrl}/streams`, true);
  if (live) return { ...live, mode: "Live now", channelUrl: baseUrl };

  const latest = await findFirstVideo(`${baseUrl}/streams?view=0&sort=dd&flow=grid`, false);
  if (!latest) throw new Error("No latest video found on channel live page");
  return { ...latest, mode: "Latest video", channelUrl: baseUrl };
}

function normalizeChannelUrl(channelUrl, handle) {
  if (channelUrl) {
    const url = new URL(channelUrl);
    url.search = "";
    url.hash = "";
    url.pathname = url.pathname.replace(/\/(videos|streams|live)\/?$/, "").replace(/\/$/, "");
    return url.toString().replace(/\/$/, "");
  }

  if (!handle) throw new Error("Missing channel URL or handle");
  return `https://www.youtube.com/${handle.startsWith("@") ? handle : `@${handle}`}`;
}

async function findFirstVideo(url, requireLive) {
  const html = await fetchYouTubeHtml(url);
  const data = extractYtInitialData(html);
  const renderers = [];
  collectVideoRenderers(data, renderers);

  const selected = requireLive ? renderers.find(isLiveRenderer) : renderers[0];
  if (selected?.videoId) {
    return withOembedMetadata({
      id: selected.videoId,
      title: textFromRuns(selected.title) || "Watch on YouTube",
      thumbnail: bestThumbnail(selected.thumbnail),
    });
  }

  const fallbackId = firstVideoIdFromHtml(html, requireLive);
  return fallbackId ? withOembedMetadata({ id: fallbackId }) : null;
}

async function fetchYouTubeHtml(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36",
      "accept-language": "en-GB,en;q=0.9",
    },
  });

  if (!response.ok) throw new Error(`YouTube request failed: ${response.status}`);
  return response.text();
}

function extractYtInitialData(html) {
  const marker = "var ytInitialData = ";
  const start = html.indexOf(marker);
  if (start === -1) throw new Error("YouTube initial data not found");

  const jsonStart = start + marker.length;
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = jsonStart; i < html.length; i += 1) {
    const char = html[i];
    if (inString) {
      escaped = char === "\\" && !escaped;
      if (char === "\"" && !escaped) inString = false;
      if (char !== "\\") escaped = false;
      continue;
    }

    if (char === "\"") inString = true;
    if (char === "{") depth += 1;
    if (char === "}") depth -= 1;
    if (depth === 0 && char === "}") return JSON.parse(html.slice(jsonStart, i + 1));
  }

  throw new Error("YouTube initial data was incomplete");
}

function collectVideoRenderers(value, output) {
  if (!value || typeof value !== "object") return;
  if (value.videoRenderer) output.push(value.videoRenderer);
  for (const child of Object.values(value)) {
    if (child && typeof child === "object") collectVideoRenderers(child, output);
  }
}

function isLiveRenderer(renderer) {
  const text = JSON.stringify(renderer.thumbnailOverlays || renderer.badges || renderer).toLowerCase();
  return text.includes('"style":"live"') || text.includes('"text":"live"') || text.includes("watching now");
}

function textFromRuns(value) {
  if (!value) return "";
  if (value.simpleText) return value.simpleText;
  if (Array.isArray(value.runs)) return value.runs.map((run) => run.text || "").join("");
  return "";
}

function bestThumbnail(value) {
  const thumbnails = value?.thumbnails || [];
  return thumbnails.at(-1)?.url || thumbnails[0]?.url || "";
}

function firstVideoIdFromHtml(html, requireLive) {
  const ids = [...html.matchAll(/"videoId":"([^"]+)"/g)];
  const seen = new Set();

  for (const match of ids) {
    const id = match[1];
    if (seen.has(id)) continue;
    seen.add(id);

    if (!requireLive) return id;

    const start = Math.max(0, match.index - 2500);
    const end = Math.min(html.length, match.index + 2500);
    if (html.slice(start, end).toLowerCase().includes('"style":"live"')) return id;
  }

  return null;
}

async function withOembedMetadata(video) {
  try {
    const response = await fetch(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${video.id}&format=json`,
    );
    if (!response.ok) return withDefaultThumbnail(video);
    const data = await response.json();
    return {
      id: video.id,
      title: data.title || video.title || "Watch on YouTube",
      thumbnail: data.thumbnail_url || video.thumbnail || `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
    };
  } catch (error) {
    return withDefaultThumbnail(video);
  }
}

function withDefaultThumbnail(video) {
  return {
    id: video.id,
    title: video.title || "Watch on YouTube",
    thumbnail: video.thumbnail || `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
  };
}

async function serveStatic(pathname, response) {
  const requested = pathname === "/" ? "/index.html" : decodeURIComponent(pathname);
  const filePath = normalize(join(root, requested));

  if (!filePath.startsWith(root) || !existsSync(filePath)) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const contentType = contentTypes[extname(filePath).toLowerCase()] || "application/octet-stream";
  response.writeHead(200, { "content-type": contentType });
  createReadStream(filePath).pipe(response);
}

function sendJson(response, status, data) {
  response.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}
