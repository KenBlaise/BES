import { saveComingSoonSignup } from "@/lib/notifyList";
import { NextResponse } from "next/server";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function redirect(request: Request, path: string) {
  const current = new URL(request.url);
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (host) current.host = host;
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) current.protocol = `${proto}:`;
  return NextResponse.redirect(new URL(path, current), 303);
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const wantsJson = contentType.includes("application/json");
  let email = "";
  if (wantsJson) {
    const body = await request.json().catch(() => null);
    email = typeof body?.email === "string" ? body.email : "";
  } else {
    const form = await request.formData().catch(() => null);
    const value = form?.get("email");
    email = typeof value === "string" ? value : "";
  }
  email = email.trim().toLowerCase();
  if (!isEmail(email)) {
    if (wantsJson) return NextResponse.json({ ok: false }, { status: 400 });
    return redirect(request, "/coming-soon");
  }

  try {
    await saveComingSoonSignup(email);
  } catch {
    if (wantsJson) return NextResponse.json({ ok: false }, { status: 500 });
    return redirect(request, "/coming-soon");
  }

  if (wantsJson) return NextResponse.json({ ok: true });
  return redirect(request, "/coming-soon?joined=1");
}
