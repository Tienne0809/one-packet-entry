import { mkdirSync, writeFileSync } from "node:fs";

// One Packet, One Genius Upgrade — one vivid sentence (<=180 chars) naming
// the single best real-world upgrade for a packet of instant noodles.
// The upgrade: brown butter (beurre noisette), whisked into the broth so it
// emulsifies glossy and silk-rich — a real chef technique, doable tonight,
// past the obvious egg / cheese / chili-oil additions.
const ENTRY =
  "Brown a knob of butter until it foams and smells of toasted hazelnuts, then whisk it into the broth so the noodles turn golden, glossy, silk-rich, and suddenly restaurant-grade.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
