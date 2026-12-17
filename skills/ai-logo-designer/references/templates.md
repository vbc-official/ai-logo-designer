# Templates & Worked Example — AI Logo Designer (AI-02)

Tài liệu này cung cấp các mẫu cấu trúc sẵn dùng (copy-ready) và một ví dụ hoàn chỉnh bằng tiếng Việt cho kỹ năng `ai-logo-designer`.

---

## Template 1: Brand Mini-Guideline Blueprint (Markdown)

```markdown
# Brand Mini-Guideline: [Tên Thương Hiệu]

## 1. Concept & Archetype
- **Archetype**: [Combination Mark / Wordmark / Abstract Mark / Lettermark / Emblem]
- **Ý tưởng cốt lõi**: [Mô tả 2–3 câu về biểu tượng và thông điệp thương hiệu]
- **Lưới vector (Grid)**: Khung `100x100` (hoặc `512x512`), nét cơ sở `8px`.
- **Clear Space**: Tối thiểu `[X]` ở 4 cạnh (`X` = chiều cao ký tự đầu tiên của wordmark).
- **Kích thước tối thiểu**: Digital `24px` (icon) / `100px` (full logo); In ấn `15mm`.

## 2. Bảng màu (Color Palette)
| Vai trò | Tên màu | HEX | RGB | CMYK | Ghi chú sử dụng |
|---|---|---|---|---|---|
| Primary | [Tên] | `#XXXXXX` | `R, G, B` | `C, M, Y, K` | Logo chính, nút CTA |
| Accent | [Tên] | `#XXXXXX` | `R, G, B` | `C, M, Y, K` | Điểm nhấn, badge |
| Neutral Dark | [Tên] | `#111827` | `17, 24, 39` | `78, 68, 55, 72` | Chữ, bản đơn sắc |
| Neutral Light | [Tên] | `#F9FAFB` | `249, 250, 251` | `2, 1, 1, 0` | Nền sáng |

## 3. Typography Pairing
- **Display / Logo**: `[Font Name]` (Weight: 600–700, Tracking: `-0.02em`)
- **Body / UI**: `[Font Name]` (Weight: 400–500, Line-height: `1.5`)

## 4. Biến thể & Kiểm thử Thu phóng
- **Full Color**: Dùng trên nền trắng/sáng.
- **Inverted**: Toàn bộ màu trắng `#FFFFFF` trên nền Primary hoặc `#111827`.
- **Monochrome**: 100% `#000000` cho in hóa đơn, dập nổi, khắc laser.
- **Scalability**: Đạt chuẩn từ `16px` favicon (dùng bản Icon-only) đến Billboard (>2m).
```

---

## Template 2: Prompt Tạo Logo Vector Tối Giản (AI Image / Vector Generator)

```text
Minimalist flat vector logo design for "[BRAND_NAME]", a [INDUSTRY] startup.
Archetype: [abstract geometric mark + clean sans-serif wordmark].
Symbol concept: [1-sentence visual metaphor, e.g., interlocking leaf and circuit node].
Color palette: [Primary HEX/name] and [Accent HEX/name] on pure solid white background (#FFFFFF).
Style: Swiss grid geometry, uniform stroke weight, sharp edges, no gradients, no 3D shadows, no mockup textures, centered composition, scalable down to 16px favicon.
```

---

## Worked Example (Tiếng Việt): Startup Công nghệ Nông nghiệp **LúaXanh**

### 1. Định hướng & Archetype
- **Đầu vào**: Tên `LúaXanh`, ngành AgriTech (cảm biến IoT cho nông trại), tính cách: Tin cậy – Bền vững – Hiện đại.
- **Archetype đề xuất**: **Combination Mark** (Biểu tượng trừu tượng kết hợp Wordmark). Biểu tượng ghép giữa *giọt nước/bông lúa* và *sóng tín hiệu Wi-Fi* đặt trong lưới vuông `100x100`, nét dày đồng nhất `8px`, bỏ chi tiết râu lúa mảnh để không bị bết khi thu nhỏ.

### 2. Bảng màu & Typography
| Vai trò | Tên màu | HEX | RGB | CMYK | Ý nghĩa |
|---|---|---|---|---|---|
| Primary | Xanh Diệp Lục | `#15803D` | `21, 128, 61` | `83, 18, 96, 4` | Nông nghiệp bền vững, sinh trưởng |
| Accent | Vàng Nắng | `#EAB308` | `234, 179, 8` | `8, 28, 98, 0` | Mùa màng bội thu, năng lượng |
| Neutral Dark | Than Đá | `#1E293B` | `30, 41, 59` | `82, 69, 48, 52` | Chữ wordmark sắc nét |
| Neutral Light | Trắng Sứ | `#F8FAFC` | `248, 250, 252` | `2, 1, 0, 0` | Nền ứng dụng & tài liệu |

- **Font chữ**: *Be Vietnam Pro* (Bold 700 cho `LúaXanh`, tracking `-0.02em`) + *Inter* (Regular 400 cho nội dung giao diện). Hỗ trợ hoàn hảo bộ dấu tiếng Việt.

### 3. Kiểm thử Thu phóng (Scalability)
- **16px Favicon**: Chỉ giữ lại biểu tượng bông lúa 2 nét + 1 chấm tròn vàng ở đỉnh; bỏ chữ `LúaXanh` để không bị nhòe.
- **120px App Icon**: Biểu tượng nằm gọn trong vùng an toàn 70% của khung vuông bo góc `rx="24"`.
- **300px Header Web**: Hiển thị đầy đủ Biểu tượng + Wordmark ngang hàng, clear space 4 cạnh tối thiểu bằng chiều cao chữ `L`.
- **Billboard (>3m)**: Dùng tỷ lệ lưới gốc, khoảng trắng an toàn giữ nguyên giúp nhận diện từ xa trên 50m.

### 4. Mã SVG Prototype (Icon-only `100x100`)
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" rx="22" fill="#F8FAFC"/>
  <path d="M50 82 C30 68 24 46 36 28 C44 38 48 52 50 82 Z" fill="#15803D"/>
  <path d="M50 82 C70 68 76 46 64 28 C56 38 52 52 50 82 Z" fill="#15803D" opacity="0.85"/>
  <circle cx="50" cy="20" r="8" fill="#EAB308"/>
</svg>
```
