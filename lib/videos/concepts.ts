// A video's concepts drawn with the curriculum page's icons (owner, 2026-12-01). CominiTube names its concepts its own
// way, so each is matched to the curriculum concept it means; one with no match keeps its topic's icon.
// The curriculum's names and marks: lib/lab/curriculum-app.json.
import CURRICULUM from "@/lib/lab/curriculum-app.json";

const byName = new Map<string, string>();
for (const s of CURRICULUM as { concepts: { name: string; mark: string }[] }[]) for (const c of s.concepts) byName.set(c.name.toLowerCase(), c.mark);

/** CominiTube's wording -> the curriculum concept it is (the same idea, named differently) */
const SAME_AS: Record<string, string> = {
  "subitization": "Subitising",
  "tell time": "Telling time",
  "compare and order numbers": "Comparing",
  "animal structure and function": "Animal parts and functions",
  "human body systems (advanced)": "Human body systems",
  "understanding place value": "Place value",
  "represent data": "Representing data",
  "sight word recognition": "Sight words",
  "collect and organize data": "Collecting data",
  "letter formation and handwriting": "Handwriting",
  "vocabulary and word relationships": "Vocabulary",
  "encoding (spelling patterns)": "Spelling patterns",
  "count, read, and write numbers": "Counting",
  // closest matches, not the same concept (owner, 2026-12-01: "fine for now", raise once before production)
  "maths story": "Story elements",
  "measurement": "Length",
  "water": "States of matter",
  "animals": "Animal parts and functions",
  "birds": "Animal parts and functions",
  "phonetic segmentation and grapheme representation": "Phonemic awareness",
};

/** the curriculum mark for a video's concept, or undefined when the curriculum has no such concept */
export function conceptMark(name: string): string | undefined {
  const key = name.trim().toLowerCase();
  return byName.get(key) ?? byName.get((SAME_AS[key] ?? "").toLowerCase());
}
