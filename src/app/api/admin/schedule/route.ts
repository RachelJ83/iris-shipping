import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminSession } from "@/lib/admin-auth";
import { getScheduleAreas, saveScheduleAreas } from "@/lib/schedule-store";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminSession())) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  return NextResponse.json({ areas: await getScheduleAreas() });
}

export async function PUT(req: Request) {
  if (!(await isAdminSession())) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const areas = await saveScheduleAreas(body.areas);
    revalidatePath("/zh/schedule");
    revalidatePath("/en/schedule");
    revalidatePath("/zh");
    revalidatePath("/en");
    return NextResponse.json({ ok: true, areas });
  } catch (err) {
    const message = err instanceof Error ? err.message : "保存失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
