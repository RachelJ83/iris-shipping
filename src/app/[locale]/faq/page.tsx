import { redirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";

/** FAQ page retired — only the five homepage questions remain. */
export default async function FaqRedirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) redirect("/zh#faq");
  redirect(`/${raw}#faq`);
}
