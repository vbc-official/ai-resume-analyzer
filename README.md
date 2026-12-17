# AI Resume Analyzer

> **EN:** Score resumes against job descriptions for ATS parseability, keyword gaps, and impact rewrites | **VI:** Chấm điểm CV đối chiếu mô tả công việc, phát hiện thiếu hụt từ khóa ATS và viết lại thành tích
> **Target Users / Đối tượng:** Job Seekers, Career Coaches / Người tìm việc, Tư vấn nghề nghiệp | **Group:** Global Bilingual | **Categories:** `Documents, Writing, Education`

Score resumes against job descriptions for ATS parseability, keyword gaps, and impact rewrites. Chấm điểm CV đối chiếu mô tả công việc, phát hiện thiếu hụt từ khóa ATS và viết lại thành tích.

---

## When to Use / Khi nào sử dụng

- Evaluate a resume or CV against a specific job description (JD) or target role.
- Check ATS compatibility, formatting red flags, and keyword match density.
- Rewrite vague responsibility bullets into measurable, achievement-driven statements.
- Tailor an existing CV for a career pivot, promotion, or international application.
- Chấm điểm CV khi đối chiếu với một mô tả công việc (JD) hoặc vị trí mục tiêu cụ thể.

## Workflow / Quy trình thực hiện

1. **ATS & Formatting Triage (Kiểm tra ATS & Định dạng)**
2. **100-Point Scorecard Evaluation (Chấm điểm theo thang 100)**
3. **Hard & Soft Skill Gap Mapping (Lập bảng thiếu hụt kỹ năng)**
4. **XYZ Impact Rewrites (Viết lại thành tích theo công thức XYZ)**
5. **Actionable Next Steps (Kế hoạch chỉnh sửa ưu tiên)**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-resume-analyzer/SKILL.md](./skills/ai-resume-analyzer/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-resume-analyzer/references/templates.md](./skills/ai-resume-analyzer/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-resume-analyzer.git
```

### Antigravity (Plugin)
Copy `ai-resume-analyzer/` into your plugins directory / Chép thư mục `ai-resume-analyzer/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-resume-analyzer\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-resume-analyzer/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-resume-analyzer/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-resume-analyzer/SKILL.md` and bilingual templates in `skills/ai-resume-analyzer/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Evaluate a resume or CV against a specific job description (JD) or target role"*
- *"Check ATS compatibility, formatting red flags, and keyword match density"*
- *"Rewrite vague responsibility bullets into measurable, achievement-driven statements"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
