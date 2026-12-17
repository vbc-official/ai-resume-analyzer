#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
