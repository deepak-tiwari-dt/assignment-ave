import { parseProfile, type Profile } from "./profile";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { portrait, landscape } from "./art";
import "./style.css";
const icons: Record<string, React.ReactNode> = {
  React: (
    <svg viewBox="0 0 24 24" stroke="#11a9d8">
      <circle cx="12" cy="12" r="1.5" fill="#11a9d8" />
      <ellipse id="orbit" cx="12" cy="12" rx="11" ry="4.3" />
      <use href="#orbit" transform="rotate(60 12 12)" />
      <use href="#orbit" transform="rotate(120 12 12)" />
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 20 20" stroke="none">
      <rect width="20" height="20" rx="3" fill="#3178c6" />
      <text x="4" y="17" fill="white" fontSize="12" fontWeight="bold">
        TS
      </text>
    </svg>
  ),
  Tailwind: (
    <svg viewBox="0 0 24 24" stroke="none" fill="#38bdf8">
      <path
        fill="#19b8de"
        d="M0 12q2-8 9-5c4 2 5 6 10 2q-2 8-9 5C6 12 5 8 0 12m5 6q2-8 9-5c4 2 5 6 10 2q-2 8-9 5c-4-2-5-6-10-2"
      />
    </svg>
  ),
};
function vcard({ name, role, email }: Profile) {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:4.0",
    "FN:" + name,
    "TITLE:" + role,
    "EMAIL:" + email,
    "END:VCARD",
    "",
  ];
  return (
    "data:text/vcard;charset=utf-8," + encodeURIComponent(lines.join("\r\n"))
  );
}
function Card({ profile }: { profile: Profile }) {
  const sky = useRef<HTMLCanvasElement>(null),
    avatar = useRef<HTMLCanvasElement>(null),
    modal = useRef<HTMLDialogElement>(null);
  const [copy, setCopy] = useState("Copy email");
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  useEffect(() => {
    document.title = profile.name + " · " + profile.role;
    portrait(avatar.current);
  }, [profile]);
  useEffect(() => {
    const theme = dark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    landscape(sky.current, dark);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [dark]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopy("Copied!");
    } catch {
      const range = document.createRange();
      const email = document.getElementById("email");
      if (email) range.selectNodeContents(email);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range);
      setCopy("Copy manually");
    }
  }
  return (
    <>
      <main>
        <header>
          <canvas
            ref={sky}
            id="landscape"
            width="222"
            height="88"
            aria-hidden="true"
          ></canvas>
          <button
            id="theme"
            aria-label={label}
            title={label}
            onClick={() => setDark(!dark)}
          >
            <svg viewBox="0 0 24 24">
              <path id="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
              <g id="sun">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" />
              </g>
            </svg>
          </button>
          <canvas
            ref={avatar}
            id="portrait"
            width="32"
            height="32"
            role="img"
            aria-label="Pixel portrait wearing glasses and a purple hoodie"
          ></canvas>
        </header>
        <section>
          <span className="status">{profile.status}</span>
          <h1>{profile.name}</h1>
          <p>{profile.role}</p>
          <ul aria-label="Technical skills">
            {profile.skills.map((skill) => (
              <li key={skill}>
                {icons[skill]}
                {skill}
              </li>
            ))}
          </ul>
          <footer>
            <button
              id="contact"
              onClick={() => {
                setCopy("Copy email");
                modal.current?.showModal();
              }}
            >
              <svg viewBox="0 0 24 24">
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              Get in touch
            </button>
            <a
              id="save"
              download={profile.name + ".vcf"}
              href={vcard(profile)}
              title="Save contact"
              aria-label="Save contact"
            >
              <svg viewBox="0 0 24 24">
                <path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4" />
              </svg>
            </a>
          </footer>
        </section>
      </main>
      <dialog ref={modal} aria-labelledby="heading">
        <h2 id="heading">Get in touch</h2>
        <span id="email">{profile.email}</span>
        <footer>
          <button onClick={copyEmail}>{copy}</button>
          <button onClick={() => modal.current?.close()}>Close</button>
        </footer>
      </dialog>
    </>
  );
}
function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch("/api/profile")
      .then((response) => {
        if (!response.ok) throw Error("Profile unavailable");
        return response.json();
      })
      .then(parseProfile)
      .then(setProfile)
      .catch(() => setFailed(true));
  }, []);
  if (failed)
    return (
      <p role="alert">
        Profile unavailable.{" "}
        <a style={{ width: "auto", padding: 12 }} href="/">
          Retry
        </a>
      </p>
    );
  return profile ? (
    <Card profile={profile} />
  ) : (
    <p role="status">Loading profile…</p>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
