import { cookies } from "next/headers";
import authModule from "../../../../lib/auth";

export async function POST() {
  const { COOKIE_NAME } = authModule;
  const store = await cookies();
  store.delete(COOKIE_NAME);
  return Response.json({ ok: true });
}
