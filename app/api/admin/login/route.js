import { cookies } from "next/headers";
import authModule from "../../../../lib/auth";

export async function POST(request) {
  const { COOKIE_NAME, createSessionToken, getAdminCredentials } = authModule;
  const payload = await request.json();
  const credentials = getAdminCredentials();

  if (payload.email !== credentials.email || payload.password !== credentials.password) {
    return Response.json({ error: "Invalid admin credentials." }, { status: 401 });
  }

  const store = await cookies();
  store.set(COOKIE_NAME, createSessionToken(payload.email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });

  return Response.json({ ok: true });
}
