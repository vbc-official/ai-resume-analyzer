---
name: ai-resume-analyzer
description: "Score resumes against job descriptions for ATS parseability, keyword gaps, and impact rewrites. Chấm điểm CV đối chiếu mô tả công việc, phát hiện thiếu hụt từ khóa ATS và viết lại thành tích."
metadata:
  title: "AI Resume Analyzer"
  group: "Global Bilingual"
  target_users: "Job Seekers, Career Coaches / Người tìm việc, Tư vấn nghề nghiệp"
  menu_categories:
    - "Documents"
    - "Writing"
    - "Education"
  version: "1.0.0"
---

# AI Resume Analyzer

An executive-grade bilingual resume evaluation and optimization skill that audits CVs against target job descriptions (JDs), diagnoses ATS parseability risks, maps hard/soft skill gaps, and rewrites weak duty statements into quantified impact bullets.

Công cụ đánh giá và tối ưu hóa CV song ngữ chuyên sâu, giúp đối chiếu hồ sơ với mô tả công việc (JD), kiểm tra khả năng đọc của hệ thống lọc hồ sơ tự động (ATS), lập bảng thiếu hụt kỹ năng và viết lại kinh nghiệm theo công thức thành tích định lượng.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

Activate this skill when the user wants to:
- Evaluate a resume or CV against a specific job description (JD) or target role.
- Check ATS compatibility, formatting red flags, and keyword match density.
- Rewrite vague responsibility bullets into measurable, achievement-driven statements.
- Tailor an existing CV for a career pivot, promotion, or international application.

Kích hoạt kỹ năng này khi người dùng cần:
- Chấm điểm CV khi đối chiếu với một mô tả công việc (JD) hoặc vị trí mục tiêu cụ thể.
- Kiểm tra mức độ thân thiện với hệ thống ATS, lỗi định dạng và mật độ từ khóa chuyên ngành.
- Viết lại các gạch đầu dòng mô tả công việc chung chung thành thành tích có số liệu thuyết phục.
- Điều chỉnh hồ sơ để chuyển ngành, ứng tuyển vị trí cao hơn hoặc nộp đơn vào công ty đa quốc gia.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer the following inputs before scoring:
1. **Resume / CV Content (Nội dung CV)**: Full text, pasted sections, or uploaded document content.
2. **Target Job Description (JD mục tiêu)**: Full JD text, or at minimum the target job title, seniority, and industry.
3. **Career Context (Bối cảnh ứng tuyển)**: Target market (Vietnam, US/EU, remote), years of experience, and whether the user prefers English, Vietnamese, or bilingual feedback.

Smart Defaults (Mặc định thông minh):
- If no JD is provided, benchmark against standard industry expectations for the stated role and seniority, and note this assumption clearly.
- If metrics are missing from the user's CV, never invent fake numbers; instead, insert bracketed placeholders like `[X%]` or `[N users]` and ask targeted follow-up questions to help the user recall real impact.
- If the user's CV is in Vietnamese for a local role, preserve natural Vietnamese business terminology alongside standard English industry terms (e.g., KPI, ROI, Stakeholder).
- If the user is a fresh graduate or career switcher, weight transferable projects, coursework, and internships under Role Fit instead of penalizing for years of tenure.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **ATS & Formatting Triage (Kiểm tra ATS & Định dạng)**
   - Scan for parsing blockers: multi-column tables, text boxes, headers/footers with critical info, icons/charts, non-standard section headers, or inconsistent date formats.
   - Verify contact block completeness, reverse-chronological clarity, and page-length appropriateness (1 page for <5 years experience, 2 pages max for senior/executive).
   - Check file-naming hygiene and consistent verb tenses (past tense for previous roles, present tense for current role).
2. **100-Point Scorecard Evaluation (Chấm điểm theo thang 100)**
   - Score across 5 weighted dimensions:
     - Keyword & Skill Alignment (Mức độ khớp từ khóa & kỹ năng): 30 pts
     - Quantified Impact & Results (Thành tích định lượng & kết quả): 25 pts
     - Role & Seniority Fit (Độ phù hợp cấp bậc & kinh nghiệm): 20 pts
     - ATS Parseability & Structure (Khả năng đọc ATS & bố cục): 15 pts
     - Clarity, Tone & Action Verbs (Ngôn ngữ, văn phong & động từ mạnh): 10 pts
3. **Hard & Soft Skill Gap Mapping (Lập bảng thiếu hụt kỹ năng)**
   - Extract must-have and nice-to-have keywords from the JD, including exact tool names, methodologies, and domain certifications.
   - Classify each into: `Matched (Đã có)`, `Partial / Weak (Có nhưng mờ nhạt)`, or `Missing (Thiếu)`.
   - Distinguish between genuine skill gaps (requiring upskilling) and phrasing gaps (experience exists but uses different terminology).
4. **XYZ Impact Rewrites (Viết lại thành tích theo công thức XYZ)**
   - Transform passive duty bullets using Google's XYZ formula: *"Accomplished [X] as measured by [Y], by doing [Z]"* (*"Đạt được [X], đo lường bằng [Y], thông qua việc thực hiện [Z]"*).
   - Provide before-and-after pairs for the top 3-5 highest-leverage bullets across the most recent roles.
   - Replace weak openers ("Responsible for", "Helped with", "Phụ trách") with high-ownership verbs ("Spearheaded", "Reduced", "Automated", "Tối ưu", "Triển khai").
5. **Actionable Next Steps (Kế hoạch chỉnh sửa ưu tiên)**
   - Rank the top 3 high-impact fixes the user can apply in under 15 minutes before submitting the application.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the analysis in the following structured order:
- **Executive Summary & Total Score (Tổng quan & Điểm tổng)**: `XX / 100` with a 2-sentence verdict on interview readiness and overall positioning.
- **Scorecard Breakdown Table (Bảng điểm chi tiết)**: Dimension, score, max score, and concise rationale grounded in CV evidence.
- **ATS & Formatting Red Flags (Cảnh báo ATS & Định dạng)**: Bulleted list of structural risks and exact fixes.
- **Hard & Soft Skill Gap Table (Bảng đối chiếu kỹ năng)**: Columns for Keyword/Skill, JD Priority, CV Status, and Recommended Placement.
- **XYZ Impact Rewrites (Viết lại thành tích XYZ)**: Original bullet vs. upgraded XYZ rewrite (with placeholders where metrics are needed).
- **Quick-Win Priorities & Clarifying Questions (Ưu tiên sửa nhanh & Câu hỏi gợi mở số liệu)**: Top 3 immediate fixes plus 3-5 quick questions to extract real numbers from the user.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Before finalizing the response, verify:
- [ ] All 5 scorecard dimensions sum accurately to 100 possible points.
- [ ] No fabricated metrics, employers, certifications, or skills were added to the user's background.
- [ ] Every rewritten bullet follows the XYZ pattern (Result + Metric + Action) and starts with a strong action verb.
- [ ] Skill gaps distinguish between true missing experience and missing phrasing/keywords.
- [ ] ATS red-flag check covers layout, tables/columns, contact placement, and section heading clarity.
- [ ] Follow-up questions target real, recallable metrics (revenue, time saved, conversion, scale).
- [ ] Output adheres to the formatting and bilingual examples in [references/templates.md](./references/templates.md).

Trước khi gửi kết quả cuối cùng, kiểm tra nhanh:
- [ ] Tổng điểm 5 tiêu chí cộng lại chính xác theo thang 100.
- [ ] Không tự bịa số liệu, chức danh, bằng cấp hay kỹ năng chưa có trong CV gốc.
- [ ] Mọi gạch đầu dòng viết lại đều theo công thức XYZ (Kết quả + Số liệu + Hành động) và mở đầu bằng động từ mạnh.
- [ ] Phân biệt rõ kỹ năng thiếu thực sự với kỹ năng đã có nhưng dùng sai từ khóa ATS.
- [ ] Đã chỉ ra lỗi bố cục ảnh hưởng tới ATS và câu hỏi gợi mở số liệu thực tế cho ứng viên.
