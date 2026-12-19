import { parseProfile } from "../../src/profile";
import data from "../../profile.json";

// Serves the same public fields as the Express route in server.ts.
const profile = parseProfile(data);

export default async () =>
  Response.json(profile, {
    headers: { "Cache-Control": "public, max-age=0, must-revalidate" },
  });

export const config = { path: "/api/profile" };
