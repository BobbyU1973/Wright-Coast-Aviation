import assert from "node:assert/strict";
import test from "node:test";
import { firstPlaylistPreviews, youtubePlaylistId } from "../src/lib/youtube-playlist.ts";

const playlist = "PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi";
const entry = (id, title, year) =>
  `<entry><yt:videoId>${id}</yt:videoId><title>${title}</title><published>${year}-01-01</published></entry>`;

test("accepts a YouTube playlist URL or ID", () => {
  assert.equal(youtubePlaylistId(playlist), playlist);
  assert.equal(youtubePlaylistId(`https://www.youtube.com/playlist?list=${playlist}`), playlist);
  assert.equal(youtubePlaylistId(`https://www.youtube.com/watch?v=aircAruvnKk&list=${playlist}`), playlist);
  assert.equal(youtubePlaylistId(`https://www.youtube.com.example/playlist?list=${playlist}`), undefined);
});

test("keeps the first three distinct playlist entries in their listed order", () => {
  const feed = [
    entry("aircAruvnKk", "First &amp; featured", 2022),
    entry("IHZwWFHWa-w", "Second &#x2708;", 2025),
    entry("aircAruvnKk", "Duplicate", 2022),
    entry("Ilg3gGewQ5U", "Third", 2024),
    entry("tIeHLnjs5U8", "Fourth", 2026)
  ].join("");

  assert.deepEqual(firstPlaylistPreviews(feed), [
    { id: "aircAruvnKk", title: "First & featured" },
    { id: "IHZwWFHWa-w", title: "Second ✈" },
    { id: "Ilg3gGewQ5U", title: "Third" }
  ]);
});

test("handles an empty playlist or a playlist with fewer than three videos", () => {
  assert.deepEqual(firstPlaylistPreviews("<feed><title>Empty</title></feed>"), []);
  assert.deepEqual(firstPlaylistPreviews(entry("aircAruvnKk", "Only video", 2022)), [
    { id: "aircAruvnKk", title: "Only video" }
  ]);
});
