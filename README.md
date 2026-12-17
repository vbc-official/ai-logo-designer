# AI Logo Designer (`AI-02`)

> **Thiết kế logo và bộ nhận diện thương hiệu.** — Dành cho **Startup** | Phân nhóm: **Ưu tiên #4 (AI Logo & Branding)** | Danh mục: `Popular, Design, Business`

Thiết kế logo và bộ nhận diện thương hiệu.

---

## Khi nào sử dụng (When to Use)

- Khi người dùng cần thiết kế logo mới cho startup, sản phẩm SaaS, thương hiệu F&B, bán lẻ hoặc dự án cá nhân.
- Khi cần tư vấn lựa chọn loại hình logo (archetype) phù hợp với giai đoạn phát triển và ngân sách nhận diện.
- Khi cần chuẩn hóa bảng màu (HEX/RGB/CMYK), cặp font chữ, khoảng trắng an toàn (clear space) và biến thể đơn sắc/âm bản.
- Khi cần xuất SVG vector cơ bản kèm hướng dẫn kiểm thử kích thước từ favicon 16px đến biển bảng ngoài trời.
- Khi cần viết prompt chuẩn xác cho công cụ tạo ảnh/vector AI để dựng bản nháp nhanh trước khi thuê designer tinh chỉnh.

## Quy trình thực hiện (Workflow)

1. **Full Color**: Bản màu đầy đủ dùng trên nền trắng/sáng.
2. **Monochrome Black**: Bản 100% đen `#000000` dùng cho hóa đơn nhiệt, dấu mộc, khắc laser.
3. **Inverted / Reversed**: Bản 100% trắng `#FFFFFF` đặt trên nền màu chủ đạo hoặc nền tối `#111827`.
4. **Icon-only / Favicon**: Chỉ giữ lại biểu tượng cốt lõi (bỏ tagline và wordmark) cho không gian hẹp.
5. `16x16px` – `32x32px` (Favicon / Tab trình duyệt): Đường nét còn tách bạch không bị bết dính?
6. `120x120px` (Avatar mạng xã hội / App icon): Biểu tượng cân đối trong cả khung tròn (Facebook/Zalo) và khung vuông bo góc (iOS/Android)?

## Tài liệu bên trong

- [skills/ai-logo-designer/SKILL.md](./skills/ai-logo-designer/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-logo-designer/references/templates.md](./skills/ai-logo-designer/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-logo-designer.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-logo-designer/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-logo-designer\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-logo-designer/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-logo-designer/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
