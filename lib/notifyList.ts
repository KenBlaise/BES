import { promises as fs } from "fs";
import path from "path";

const FILE_PATH = path.join(process.cwd(), "data", "notify-signups.json");
const SQUARE_VERSION = "2026-11-18";

function squareOrigin() {
  return process.env.SQUARE_ENVIRONMENT === "sandbox"
    ? "https://connect.squareupsandbox.com"
    : "https://connect.squareup.com";
}

async function squarePost(token: string, path: string, body: unknown) {
  const response = await fetch(`${squareOrigin()}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Square-Version": SQUARE_VERSION,
    },
    body: JSON.stringify(body),
  });
  const payload = (await response.json().catch(() => null)) as {
    customers?: unknown[];
    errors?: { detail?: string }[];
  } | null;
  if (!response.ok) {
    throw new Error(payload?.errors?.[0]?.detail || "Square could not save this signup.");
  }
  return payload;
}

async function saveLocal(email: string) {
  await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
  let emails: string[] = [];
  try {
    const parsed = JSON.parse(await fs.readFile(FILE_PATH, "utf8"));
    if (Array.isArray(parsed)) emails = parsed.filter((item) => typeof item === "string");
  } catch {
    emails = [];
  }
  if (!emails.includes(email)) emails.push(email);
  await fs.writeFile(FILE_PATH, JSON.stringify(emails, null, 2));
}

async function saveInSquare(email: string, token: string) {
  const existing = await squarePost(token, "/v2/customers/search", {
    query: { filter: { email_address: { exact: email } } },
  });
  if (Array.isArray(existing?.customers) && existing.customers.length > 0) return;

  await squarePost(token, "/v2/customers", {
    idempotency_key: crypto.randomUUID(),
    email_address: email,
    note: "Signed up on the coming soon page.",
  });
}

export async function saveComingSoonSignup(email: string) {
  const token = process.env.SQUARE_ACCESS_TOKEN?.trim();
  if (!token) {
    await saveLocal(email);
    return;
  }
  await saveInSquare(email, token);
}
