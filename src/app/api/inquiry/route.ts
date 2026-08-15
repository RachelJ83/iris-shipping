import { NextResponse } from "next/server";

const TO = "mkt@irisshipping.cn";
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_FILES = 8;

function text(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_form" }, { status: 400 });
  }

  const kind = text(form, "kind") === "quote" ? "quote" : "contact";
  const replyTo = text(form, "email");
  if (!replyTo.includes("@")) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const payload = new FormData();
  payload.set("_captcha", "false");
  payload.set("_template", "table");
  payload.set("_replyto", replyTo);
  payload.set("to", TO);

  if (kind === "quote") {
    payload.set("_subject", `[IRIS Quote] ${text(form, "company") || replyTo}`);
    payload.set("Type", "Quote request");
    payload.set("Company", text(form, "company"));
    payload.set("PIC", text(form, "pic"));
    payload.set("Phone", `+86 ${text(form, "phone")}`);
    payload.set("Email", replyTo);
    payload.set("Cargo", text(form, "cargo"));
    payload.set("Quantity", text(form, "quantity"));
    payload.set("Weight (MT)", text(form, "weight"));
    payload.set("Volume (CBM)", text(form, "volume"));
    payload.set("POL", text(form, "pol"));
    payload.set("POD", text(form, "pod"));
    payload.set("L/D terms", text(form, "ldTerm"));
    payload.set("Ready date", text(form, "readyDate"));
    payload.set("Remarks", text(form, "remarks"));
  } else {
    payload.set("_subject", `[IRIS Message] ${text(form, "company") || replyTo}`);
    payload.set("Type", "Leave a message");
    payload.set("Name", text(form, "name"));
    payload.set("Company", text(form, "company"));
    payload.set("Email", replyTo);
    payload.set("Phone", `+86 ${text(form, "phone")}`);
    payload.set("Service", text(form, "serviceType"));
    payload.set("Message", text(form, "message"));
  }

  const files = form.getAll("files").filter((item): item is File => item instanceof File);
  if (files.length > MAX_FILES) {
    return NextResponse.json({ ok: false, error: "too_many_files" }, { status: 400 });
  }
  for (const file of files) {
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json({ ok: false, error: "file_too_large" }, { status: 400 });
    }
    payload.append("attachment", file, file.name);
  }

  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(TO)}`, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: payload,
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error("inquiry mail failed", response.status, detail);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
