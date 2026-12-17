# AI Logo Designer

> **EN:** Design logos and complete brand identity kits | **VI:** Thiết kế logo và bộ nhận diện thương hiệu
> **Target Users / Đối tượng:** Startups / Startup | **Group:** Priority #4 (AI Logo & Branding) | **Categories:** `Popular, Design, Business`

Design logos and complete brand identity kits. Thiết kế logo và bộ nhận diện thương hiệu.

---

## When to Use / Khi nào sử dụng

- Khi người dùng cần thiết kế logo mới cho startup, sản phẩm SaaS, thương hiệu F&B, bán lẻ hoặc dự án cá nhân.
- Khi cần tư vấn lựa chọn loại hình logo (archetype) phù hợp với giai đoạn phát triển và ngân sách nhận diện.
- Khi cần chuẩn hóa bảng màu (HEX/RGB/CMYK), cặp font chữ, khoảng trắng an toàn (clear space) và biến thể đơn sắc/âm bản.
- Khi cần xuất SVG vector cơ bản kèm hướng dẫn kiểm thử kích thước từ favicon 16px đến biển bảng ngoài trời.
- Khi cần viết prompt chuẩn xác cho công cụ tạo ảnh/vector AI để dựng bản nháp nhanh trước khi thuê designer tinh chỉnh.

## Workflow / Quy trình thực hiện

1. Định vị & Chọn Logo Archetype
2. Thiết kế Cấu trúc Vector & Lưới SVG (SVG/Vector Grid Principles)
3. Tâm lý học Màu sắc & Hệ màu Đa kênh
4. Ghép cặp Font chữ (Typography Pairing)
5. Biến thể Đơn sắc & Kiểm thử Khả năng Thu phóng (Scalability Tests)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-logo-designer/SKILL.md](./skills/ai-logo-designer/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-logo-designer/references/templates.md](./skills/ai-logo-designer/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-logo-designer.git
```

### Antigravity (Plugin)
Copy `ai-logo-designer/` into your plugins directory / Chép thư mục `ai-logo-designer/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-logo-designer\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-logo-designer/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-logo-designer/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-logo-designer/SKILL.md` and bilingual templates in `skills/ai-logo-designer/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Khi người dùng cần thiết kế logo mới cho startup, sản phẩm SaaS, thương hiệu F&B, bán lẻ hoặc dự án cá nhân"*
- *"Khi cần tư vấn lựa chọn loại hình logo (archetype) phù hợp với giai đoạn phát triển và ngân sách nhận diện"*
- *"Khi cần chuẩn hóa bảng màu (HEX/RGB/CMYK), cặp font chữ, khoảng trắng an toàn (clear space) và biến thể đơn sắc/âm bản"*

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
