export type VideoPreview = { id: string; title: string };

const defaultVideos: VideoPreview[] = [
  { id: "RaEyu_3S_lw", title: "What a discovery flight looks like" },
  { id: "xgljpECVZUc", title: "Your first flight lesson" },
  { id: "SZUe9eKYMOc", title: "A wing-camera view of the Outer Banks" }
];

const playlistIdPattern = /^[\w-]{13,80}$/;
const youtubeHosts = new Set(["www.youtube.com", "youtube.com", "m.youtube.com"]);

export function youtubePlaylistId(value: string) {
  const input = value.trim();
  if (playlistIdPattern.test(input)) return input;

  try {
    const url = new URL(input);
    const id = url.searchParams.get("list");
    if (url.protocol === "https:" && youtubeHosts.has(url.hostname) && id && playlistIdPattern.test(id)) {
      return id;
    }
  } catch {
    // The playlist setting can be left blank.
  }

  return undefined;
}

const featuredPlaylistId = youtubePlaylistId(process.env.YOUTUBE_FEATURED_PLAYLIST ?? "") ?? "PLHVZcTbHKjwM";
export const featuredPlaylistUrl = `https://www.youtube.com/playlist?list=${featuredPlaylistId}`;

const xmlEntities: Record<string, string> = {
  amp: "&",
  apos: "'",
  gt: ">",
  lt: "<",
  quot: '"'
};

function decodeXmlTitle(title: string) {
  return title.replace(/&(amp|apos|gt|lt|quot|#\d+|#x[\da-fA-F]+);/g, (entity, name: string) => {
    if (!name.startsWith("#")) return xmlEntities[name];

    const value = name.startsWith("#x") ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1));
    return value > 0 && value <= 0x10ffff ? String.fromCodePoint(value) : entity;
  });
}

export function firstPlaylistPreviews(xml: string) {
  const videos = new Map<string, VideoPreview>();

  // YouTube returns playlist entries in the playlist's display order.
  for (const [, entry] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1].trim();
    if (!id || !title || videos.has(id)) continue;

    videos.set(id, { id, title: decodeXmlTitle(title) });
    if (videos.size === 3) break;
  }

  return [...videos.values()];
}

export async function getFeaturedVideos() {
  const feed = new URL("https://www.youtube.com/feeds/videos.xml");
  feed.searchParams.set("playlist_id", featuredPlaylistId);

  try {
    const response = await fetch(feed, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000)
    });
    if (response.ok) {
      const videos = firstPlaylistPreviews(await response.text());
      if (videos.length > 0) return videos;
    }
  } catch {
    // Keep the gallery usable when YouTube is temporarily unavailable.
  }

  return defaultVideos;
}
