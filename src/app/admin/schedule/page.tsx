import { redirect } from "next/navigation";
import { AdminScheduleEditor } from "@/components/AdminScheduleEditor";
import { isAdminSession } from "@/lib/admin-auth";
import { getScheduleAreas } from "@/lib/schedule-store";

export const dynamic = "force-dynamic";

export default async function AdminSchedulePage() {
  if (!(await isAdminSession())) {
    redirect("/admin/login");
  }
  const areas = await getScheduleAreas();
  return <AdminScheduleEditor initial={areas} />;
}
