# MERN profile card

![Mobile and desktop previews](preview.png)

Use Node.js 22, npm and MongoDB Community Server. Run these commands from the project folder.

1. Install dependencies with `npm ci`.
2. Start the local database with `npm run db` in one terminal on macOS or Linux. It stores data in .data and listens on loopback port 27139.
3. In another terminal run `npm start`. This bundles React and CSS with esbuild and starts Express. Open http://127.0.0.1:3139.

Alternatively, set MONGODB_URI to a MongoDB connection string including the database name for both start and seed. PORT overrides the HTTP port.

## Personalize

On first launch the server creates the primary document in the profiles collection from profile.json. Edit profile.json and run `npm run seed` to update those fields, then refresh the browser. Only use details you want visible to visitors. The browser reads GET /api/profile. The theme preference stays in local storage.

## Verify

Check the API at http://127.0.0.1:3139/api/profile. Resize the browser, toggle the theme and reload. Open Get in touch, copy the address and paste it into a text editor. Save the contact and check the downloaded vCard. Restart npm start after changing frontend code.

## TypeScript

Run `npm run typecheck` for strict checks without generating files. The build checks types, bundles server.ts into dist/server.js and compiles src/main.tsx into public/main.js. Edit the TypeScript sources directly. The React client and Express server share the profile definition and validator in src/profile.ts.
