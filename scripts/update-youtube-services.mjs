import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const dataFile = path.join(root, "src/data/youtube-services.js");
const channelId = "UCFZLA6Sf4hAKjO7BL8ZrxNQ";
const feedUrl = "https://www.youtube.com/feeds/videos.xml?channel_id=" + channelId;
// Hope's November 29 contemporary recording is public in the feed but unavailable in embeds.
const knownUnplayableEmbedIds = new Set(["RTTr28jpmmM"]);
const servicePatterns = {
  contemporary: /(^|[^0-9])9\s*[:.]\s*45\s*(?:a\.?m\.?)?(?=[^0-9]|$)/i,
  traditional: /(^|[^0-9])11\s*[:.]\s*15\s*(?:a\.?m\.?)?(?=[^0-9]|$)/i,
};

function decodeXml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function xmlValue(entry, tag) {
  const escapedTag = tag.replace(":", "\\:");
  const match = entry.match(
    new RegExp("<" + escapedTag + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + escapedTag + ">", "i"),
  );
  return match ? decodeXml(match[1].trim()) : "";
}

function entryData(entry) {
  return {
    title: xmlValue(entry, "title"),
    videoId: xmlValue(entry, "yt:videoId"),
    publishedAt: xmlValue(entry, "published"),
  };
}

function latestMatch(entries, pattern) {
  return entries
    .filter(
      (video) =>
        /\bservice\b/i.test(video.title) &&
        pattern.test(video.title) &&
        !knownUnplayableEmbedIds.has(video.videoId),
    )
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))[0];
}

try {
  const response = await fetch(feedUrl, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error("YouTube feed returned HTTP " + response.status);

  const xml = await response.text();
  const entries = [...xml.matchAll(/<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry>/gi)].map((match) =>
    entryData(match[1]),
  );
  const contemporary = latestMatch(entries, servicePatterns.contemporary);
  const traditional = latestMatch(entries, servicePatterns.traditional);
  if (!contemporary || !traditional) {
    throw new Error("The feed did not contain a recent 9:45 AM and 11:15 AM service video.");
  }

  const data = {
    channelId,
    refreshedAt: new Date().toISOString(),
    contemporary,
    traditional,
  };
  await writeFile(
    dataFile,
    "export const latestServiceVideos = " + JSON.stringify(data, null, 2) + ";\n",
    "utf8",
  );
  console.log("Updated Hope service videos from YouTube:");
  console.log("  9:45 AM  " + contemporary.title);
  console.log("  11:15 AM " + traditional.title);
} catch (error) {
  try {
    await readFile(dataFile, "utf8");
    console.warn(
      "Could not refresh Hope's YouTube feed; keeping the last saved videos. " + error.message,
    );
  } catch {
    console.error("Could not load Hope's YouTube feed or its saved video data. " + error.message);
    process.exitCode = 1;
  }
}
