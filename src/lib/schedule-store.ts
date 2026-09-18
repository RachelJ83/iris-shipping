import { promises as fs } from "fs";
import path from "path";
import {
  scheduleAreas as defaultScheduleAreas,
  type ScheduleArea,
  type ScheduleRow,
} from "@/content/schedule";

const DATA_PATH = path.join(process.cwd(), "data", "schedule.json");

function isRow(value: unknown): value is ScheduleRow {
  if (!value || typeof value !== "object") return false;
  const row = value as ScheduleRow;
  return (
    typeof row.vessel === "string" &&
    typeof row.laycan === "string" &&
    typeof row.lp === "string" &&
    Array.isArray(row.dp) &&
    row.dp.every((p) => typeof p === "string")
  );
}

function isArea(value: unknown): value is ScheduleArea {
  if (!value || typeof value !== "object") return false;
  const area = value as ScheduleArea;
  return (
    typeof area.id === "string" &&
    typeof area.area === "string" &&
    typeof area.labelZh === "string" &&
    typeof area.labelEn === "string" &&
    Array.isArray(area.rows) &&
    area.rows.every(isRow)
  );
}

export function validateScheduleAreas(input: unknown): ScheduleArea[] {
  if (!Array.isArray(input) || input.length === 0) {
    throw new Error("船期数据无效");
  }
  if (!input.every(isArea)) {
    throw new Error("船期字段不完整");
  }
  return input.map((area) => ({
    ...area,
    id: area.id.trim(),
    area: area.area.trim(),
    labelZh: area.labelZh.trim(),
    labelEn: area.labelEn.trim(),
    rows: area.rows
      .map((row) => ({
        vessel: row.vessel.trim(),
        laycan: row.laycan.trim(),
        lp: row.lp.trim(),
        dp: row.dp.map((p) => p.trim()).filter(Boolean),
      }))
      .filter((row) => row.vessel || row.laycan || row.lp || row.dp.length),
  }));
}

export async function getScheduleAreas(): Promise<ScheduleArea[]> {
  try {
    const raw = await fs.readFile(DATA_PATH, "utf8");
    return validateScheduleAreas(JSON.parse(raw));
  } catch {
    return defaultScheduleAreas;
  }
}

export async function saveScheduleAreas(input: unknown): Promise<ScheduleArea[]> {
  const areas = validateScheduleAreas(input);
  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(DATA_PATH, `${JSON.stringify(areas, null, 2)}\n`, "utf8");
  return areas;
}
