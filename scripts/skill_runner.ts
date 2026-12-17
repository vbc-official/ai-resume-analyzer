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
  "slug": "ai-resume-analyzer",
  "title": "AI Resume Analyzer - Score resumes against job descriptions for ATS parseability, keyword gaps, and impact rewrites | Chấm điểm CV đối chiếu mô tả công việc, phát hiện thiếu hụt từ khóa ATS và viết lại thành tích",
  "description": "Score resumes against job descriptions for ATS parseability, keyword gaps, and impact rewrites. Chấm điểm CV đối chiếu mô tả công việc, phát hiện thiếu hụt từ khóa ATS và viết lại thành tích. Target: Job Seekers, Career Coaches / Người tìm việc, Tư vấn nghề nghiệp.",
  "prompts": [
    "Evaluate a resume or CV against a specific job description (JD) or target role",
    "Check ATS compatibility, formatting red flags, and keyword match density",
    "Rewrite vague responsibility bullets into measurable, achievement-driven statements"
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

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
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
