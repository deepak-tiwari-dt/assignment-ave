export interface Profile {
  name: string;
  role: string;
  skills: string[];
  email: string;
  status: string;
}

export function parseProfile(input: unknown): Profile {
  if (!input || typeof input !== "object") throw new Error("Missing profile");
  const { name, role, skills, email, status } = input as Record<
    string,
    unknown
  >;
  if (
    typeof name !== "string" ||
    typeof role !== "string" ||
    typeof email !== "string" ||
    typeof status !== "string" ||
    !Array.isArray(skills) ||
    !skills.every((skill) => typeof skill === "string")
  )
    throw new Error("Invalid profile fields");
  return { name, role, skills, email, status };
}
