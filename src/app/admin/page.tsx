import { redirect } from "next/navigation";
import { isAdminSession } from "@/lib/admin-auth";

export default async function AdminIndexPage() {
  if (await isAdminSession()) redirect("/admin/schedule");
  redirect("/admin/login");
}
