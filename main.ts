import { mkdirSync, writeFileSync } from "node:fs";
const line = "At midnight I open the fridge 'just to look,' fork already in hand, while the leftovers stare back like tenants hearing the landlord's key.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
