import { NextResponse } from "next/server";
import {
  adminConfigured,
  createSessionToken,
  setAdminCookie,
  verifyCredentials,
} from "@/lib/admin-auth";

const attempts = new Map<string, { n: number; t: number }>();

function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

export async function POST(req: Request) {
  if (!adminConfigured()) {
    return NextResponse.json({ error: "后台未配置账号" }, { status: 500 });
  }
  const ip = clientIp(req);
  const now = Date.now();
  const rec = attempts.get(ip);
  if (rec && now - rec.t < 15 * 60 * 1000 && rec.n >= 8) {
    return NextResponse.json({ error: "尝试次数过多，请稍后再试" }, { status: 429 });
  }

  let body: { username?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "请求无效" }, { status: 400 });
  }

  if (!verifyCredentials(body.username ?? "", body.password ?? "")) {
    attempts.set(ip, { n: (rec && now - rec.t < 15 * 60 * 1000 ? rec.n : 0) + 1, t: now });
    return NextResponse.json({ error: "账号或密码不正确" }, { status: 401 });
  }

  attempts.delete(ip);
  await setAdminCookie(createSessionToken());
  return NextResponse.json({ ok: true });
}
