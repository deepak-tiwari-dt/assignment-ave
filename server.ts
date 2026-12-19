import { parseProfile, type Profile } from "./src/profile";
import type { ErrorRequestHandler } from "express";
import express from "express";
import { MongoClient } from "mongodb";
import { readFile } from "node:fs/promises";

const client = new MongoClient(
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27139/profile_card",
  { serverSelectionTimeoutMS: 4000 },
);
const profile = parseProfile(
  JSON.parse(
    await readFile(new URL("../profile.json", import.meta.url), "utf8"),
  ),
);
const reseed = process.argv.includes("--seed");
const key = { _id: "primary" };
try {
  await client.connect();
  const profiles = client
    .db()
    .collection<Profile & { _id: string }>("profiles");
  await profiles.updateOne(
    key,
    reseed ? { $set: profile } : { $setOnInsert: profile },
    { upsert: true },
  );
  if (reseed) {
    console.log("Profile updated");
    await client.close();
  } else {
    const app = express();
    app.get("/api/profile", async (req, res) => {
      const data = await profiles.findOne<Profile>(key, {
        projection: {
          _id: 0,
          name: 1,
          role: 1,
          skills: 1,
          status: 1,
          email: 1,
        },
      });
      if (!data) return res.sendStatus(404);
      res.json(data);
    });
    app.use(express.static("public"));
    const onError: ErrorRequestHandler = (err, req, res, next) => {
      console.error(err.message);
      res.status(503).json({ error: "Profile unavailable" });
    };
    app.use(onError);
    const port = Number(process.env.PORT || 3139);
    const server = app.listen(port, "127.0.0.1", () =>
      console.log("http://127.0.0.1:" + port),
    );
    for (const signal of ["SIGTERM", "SIGINT"])
      process.once(signal, () => server.close(() => client.close()));
  }
} catch (error) {
  console.error(
    "Could not initialize profile. Check MongoDB or run npm run db.",
    error instanceof Error ? error.message : String(error),
  );
  await client.close();
  process.exitCode = 1;
}
