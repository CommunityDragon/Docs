// 2XKO: the moves of Ahri whose buttons are known, with their videos.
import type { TwoXkoFightersFile } from "../cdragon";

const base = "https://static.communitydragon.org/2xko/latest/";
const response = await fetch(`${base}cdragon/fighters/en_us.json`);
if (!response.ok) throw new Error(`${response.status} ${response.url}`);
const { fighters }: TwoXkoFightersFile = await response.json();

const ahri = fighters.find(({ id }) => id === "ahri");
for (const { input, kind, name, video } of ahri?.moves ?? []) {
  if (input === null) continue;
  console.log(input, kind, name, video ? new URL(video, base).href : "no video");
}
