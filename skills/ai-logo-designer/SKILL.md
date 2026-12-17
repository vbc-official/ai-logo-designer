---
name: ai-logo-designer
description: Thiết kế logo và bộ nhận diện thương hiệu mini cho startup và doanh nghiệp mới. Hỗ trợ chọn archetype, bảng màu HEX/RGB/CMYK, ghép cặp font chữ, đặc tả lưới SVG và kiểm thử khả năng thu phóng.
metadata:
  code: AI-02
  title: "AI Logo Designer"
  group: "Tiềm năng"
  priority: 4
  score: 5
  target_users: "Startup"
  menu_categories: ["Popular", "Design", "Business"]
  version: "1.0.0"
---

# AI Logo Designer

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng này biến ý tưởng thương hiệu sơ khai thành bản đặc tả thiết kế logo hoàn chỉnh, mã nguồn SVG sạch (hoặc prompt tạo vector chuẩn xác) và bộ nhận diện thương hiệu thu gọn (Brand Mini-Guideline) sẵn sàng đưa vào sản xuất cho startup.

## Khi nào kích hoạt (When to Use)

- Khi người dùng cần thiết kế logo mới cho startup, sản phẩm SaaS, thương hiệu F&B, bán lẻ hoặc dự án cá nhân.
- Khi cần tư vấn lựa chọn loại hình logo (archetype) phù hợp với giai đoạn phát triển và ngân sách nhận diện.
- Khi cần chuẩn hóa bảng màu (HEX/RGB/CMYK), cặp font chữ, khoảng trắng an toàn (clear space) và biến thể đơn sắc/âm bản.
- Khi cần xuất SVG vector cơ bản kèm hướng dẫn kiểm thử kích thước từ favicon 16px đến biển bảng ngoài trời.
- Khi cần viết prompt chuẩn xác cho công cụ tạo ảnh/vector AI để dựng bản nháp nhanh trước khi thuê designer tinh chỉnh.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Thu thập tối đa 5 thông tin cốt lõi; nếu người dùng bỏ trống, áp dụng **Smart Defaults** và ghi chú rõ để họ điều chỉnh:

1. **Tên thương hiệu & Tagline** *(Bắt buộc)*: Tên chính xác cần hiển thị và khẩu hiệu ngắn (nếu có).
2. **Ngành nghề & Định vị** *(Default: Công nghệ / Dịch vụ hiện đại, phân khúc trung-cao cấp)*: Giúp xác định tâm lý màu sắc và hình khối.
3. **Tính cách thương hiệu (3 tính từ)** *(Default: Tin cậy, Tối giản, Linh hoạt)*: Định hướng đường nét (bo góc thân thiện vs. góc cạnh sắc sảo).
4. **Kênh sử dụng chính** *(Default: Digital-first - Website, App icon, Mạng xã hội, kèm in ấn bao bì cơ bản)*: Quyết định độ chi tiết tối đa của biểu tượng.
5. **Ràng buộc màu sắc / Kiêng kỵ** *(Default: Không giới hạn; tránh quá 3 màu chủ đạo)*: Màu yêu thích hoặc màu cần tránh theo phong thủy/đối thủ.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Định vị & Chọn Logo Archetype
Đánh giá tên thương hiệu (độ dài, khả năng phát âm, ý nghĩa ẩn dụ) để đề xuất 1-2 **Logo Archetypes** tối ưu từ 5 nhóm chuẩn:

- **Wordmark (Logotype)**: Chỉ dùng chữ cách điệu - phù hợp tên ngắn, độc đáo (3-8 ký tự), giúp người xem nhớ mặt chữ ngay lập tức.
- **Lettermark (Monogram)**: Chữ cái viết tắt (2-4 ký tự) - tối ưu khi tên thương hiệu dài hoặc gồm nhiều từ ghép.
- **Pictorial Mark**: Biểu tượng hình học/vật thể dễ nhận diện - rất tốt cho app icon khi thương hiệu đã có độ phủ nhất định.
- **Abstract Mark**: Hình khối trừu tượng truyền tải giá trị cốt lõi - lý tưởng cho startup công nghệ/đa ngành cần tính độc bản cao.
- **Emblem / Combination Mark**: Kết hợp biểu tượng + chữ (hoặc đóng khung) - linh hoạt nhất cho startup mới gia nhập thị trường vì tách rời được khi cần.

### Bước 2: Thiết kế Cấu trúc Vector & Lưới SVG (SVG/Vector Grid Principles)
- **Hệ lưới cơ sở (Grid System)**:
  - Khuyến nghị khung vuông `100x100` hoặc `512x512` (tỷ lệ vàng `1:1.618` hoặc lưới module `8px`).
  - Căn tâm quang học (optical centering) cho các hình tam giác, chữ A/V hoặc biểu tượng bất đối xứng.
- **Khoảng trắng an toàn (Clear Space)**:
  - Tối thiểu bằng chiều cao chữ cái đầu hoặc `1x` đơn vị chiều cao biểu tượng ở cả 4 cạnh.
  - Tuyệt đối không đặt chữ, viền khung hoặc yếu tố trang trí khác xâm phạm vùng này.
- **Kỷ luật Vector**:
  - Giới hạn số điểm neo (anchor points) và giữ độ dày nét (stroke weight) đồng nhất trên toàn bộ biểu tượng.
  - Ưu tiên hình khối phẳng (flat vector), tránh gradient phức tạp hoặc bóng đổ gây vỡ khi cắt decal, in lụa hoặc thêu đồng phục.
- **Xuất SVG mẫu**:
  - Đảm bảo `viewBox="0 0 100 100"`, dùng `<path>`/`<circle>`/`<rect>` tối giản.
  - Định nghĩa mã màu HEX rõ ràng và tuyệt đối không nhúng ảnh raster (`<image>`).

### Bước 3: Tâm lý học Màu sắc & Hệ màu Đa kênh
Xây dựng bảng màu gồm **1 màu chủ đạo (Primary)**, **1 màu nhấn (Accent)** và **2 màu trung tính (Dark/Light Neutral)**:

| Nhóm màu | Tâm lý & Thông điệp | Ngành hàng phù hợp |
|---|---|---|
| Xanh dương / Navy | Tin cậy, công nghệ, bảo mật | SaaS, Fintech, Y tế, B2B |
| Xanh lá | Bền vững, hữu cơ, sinh trưởng | AgriTech, F&B sạch, Sức khỏe |
| Cam / San hô / Vàng | Năng lượng, sáng tạo, thân thiện | Giáo dục, Ẩm thực, Bán lẻ |
| Đen / Than chì / Vàng đồng | Sang trọng, tối giản, quyền lực | Thời trang, Mỹ phẩm, Bất động sản |
| Tím / Indigo | Đổi mới, trí tuệ, khác biệt | AI, Thiết kế, Giải trí số |

- Cung cấp đủ 3 hệ màu: **HEX** (web/UI), **RGB** (màn hình/social), **CMYK** (in ấn offset/bao bì).
- Kiểm tra độ tương phản tối thiểu theo chuẩn WCAG AA (`>= 4.5:1` cho chữ nhỏ, `>= 3:1` cho biểu tượng/logo lớn trên nền).

### Bước 4: Ghép cặp Font chữ (Typography Pairing)
- Đề xuất **1 Font tiêu đề / Logo** và **1 Font nội dung (Body)** (ưu tiên Google Fonts hỗ trợ đầy đủ bộ dấu tiếng Việt như *Be Vietnam Pro, Plus Jakarta Sans, Inter, Montserrat, Merriweather, Lora*).
- Nêu rõ độ đậm (weight), khoảng cách chữ (tracking/letter-spacing) và quy tắc sử dụng thay thế khi hệ thống không hỗ trợ file vector (email, văn bản nội bộ).
- Quy định kích thước tối thiểu cho tagline đi kèm (không nhỏ hơn `8pt` khi in hoặc `11px` trên web).

### Bước 5: Biến thể Đơn sắc & Kiểm thử Khả năng Thu phóng (Scalability Tests)
Định nghĩa đủ **4 biến thể bắt buộc**:

1. **Full Color**: Bản màu đầy đủ dùng trên nền trắng/sáng.
2. **Monochrome Black**: Bản 100% đen `#000000` dùng cho hóa đơn nhiệt, dấu mộc, khắc laser.
3. **Inverted / Reversed**: Bản 100% trắng `#FFFFFF` đặt trên nền màu chủ đạo hoặc nền tối `#111827`.
4. **Icon-only / Favicon**: Chỉ giữ lại biểu tượng cốt lõi (bỏ tagline và wordmark) cho không gian hẹp.

Kiểm thử mô phỏng qua **4 mốc kích thước**:

1. `16x16px` - `32x32px` (Favicon / Tab trình duyệt): Đường nét còn tách bạch không bị bết dính?
2. `120x120px` (Avatar mạng xã hội / App icon): Biểu tượng cân đối trong cả khung tròn (Facebook/Zalo) và khung vuông bo góc (iOS/Android)?
3. `300px` chiều ngang (Header website / Namecard): Chữ phụ/tagline còn đọc được rõ ràng ở khoảng cách nhìn tự nhiên?
4. Khổ lớn `> 2m` (Billboard / Backdrop sự kiện): Tỷ lệ các mảng khối cân đối, không lộ lỗi lệch lưới?

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày kết quả theo đúng 6 phần sau để người dùng dễ lưu trữ hoặc bàn giao cho designer/developer:

1. **Tóm tắt Định hướng & Archetype đề xuất**
   - Phân tích lý do chọn archetype phù hợp với độ dài tên và ngành hàng.
   - Đề xuất 2-3 hướng concept ngắn gọn để người dùng chọn trước khi đi sâu.
2. **Đặc tả Hình khối & Lưới Vector**
   - Tỷ lệ lưới (`100x100` / `512x512`), khoảng trắng an toàn (clear space), kích thước tối thiểu.
   - Kèm mã `<svg>` prototype sạch nếu người dùng cần bản xem trước ngay.
3. **Bảng màu Nhận diện (Color Palette)**
   - Bảng Markdown gồm: Tên màu, Vai trò, HEX, RGB, CMYK và Ý nghĩa tâm lý.
4. **Hệ thống Font chữ (Typography Pairing)**
   - Font chính, Font phụ, khả năng hỗ trợ dấu tiếng Việt và quy tắc tracking/weight.
5. **Ma trận Biến thể & Kiểm thử Thu phóng**
   - 4 biến thể bắt buộc (Full Color, Monochrome, Inverted, Icon-only).
   - Bảng đánh giá khả năng hiển thị qua 4 mốc từ `16px` đến Billboard.
6. **Prompt sẵn dùng cho Công cụ Tạo ảnh / Vector AI**
   - Prompt tiếng Anh tối ưu cho Midjourney/Ideogram/Figma AI để render nhanh mockup.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi hoàn tất câu trả lời, tự kiểm tra toàn bộ các tiêu chí sau:

- [ ] Đã xác định rõ Logo Archetype phù hợp với độ dài tên thương hiệu và kênh sử dụng chính chưa?
- [ ] Bảng màu có đủ 3 hệ HEX, RGB, CMYK và đảm bảo độ tương phản trên nền sáng/tối chưa?
- [ ] Font chữ đề xuất có hỗ trợ đầy đủ bộ dấu tiếng Việt (nếu thương hiệu dùng tiếng Việt) không?
- [ ] Đã có đủ biến thể đơn sắc (100% Black), âm bản (White on Dark) và icon-only chưa?
- [ ] Đã kiểm tra tính khả thi ở kích thước siêu nhỏ `16px` (không có chi tiết mảnh dưới `1.5px` quy đổi)?
- [ ] Đã tham chiếu và áp dụng đúng mẫu tại [references/templates.md](./references/templates.md) chưa?
