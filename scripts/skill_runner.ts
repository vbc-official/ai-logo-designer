import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-logo-designer",
  "title": "AI Logo Designer - Design logos and complete brand identity kits | Thiết kế logo và bộ nhận diện thương hiệu",
  "description": "Design logos and complete brand identity kits. Thiết kế logo và bộ nhận diện thương hiệu. Target: Startups / Startup.",
  "prompts": [
    "Khi người dùng cần thiết kế logo mới cho startup, sản phẩm SaaS, thương hiệu F&B, bán lẻ hoặc dự án cá nhân",
    "Khi cần tư vấn lựa chọn loại hình logo (archetype) phù hợp với giai đoạn phát triển và ngân sách nhận diện",
    "Khi cần chuẩn hóa bảng màu (HEX/RGB/CMYK), cặp font chữ, khoảng trắng an toàn (clear space) và biến thể đơn sắc/âm bản"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
