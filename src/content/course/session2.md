---
title: "Buổi 2: Thu thập Dữ liệu Doanh nghiệp Thủy sản (Web Scraping thuần với n8n)"
description: "Dùng n8n cào hàng loạt danh sách công ty từ các nguồn công khai không bị chặn bằng HTTP Request và HTML Extract."
session: "Buổi 2"
badge: "Web Scraping"
badgeType: "coral"
order: 2
---

Chào mừng bạn đến với Buổi 2. Trong buổi học này chúng ta sẽ đi vào phần thực chiến thu thập dữ liệu bằng n8n.

Mục tiêu chính là trích xuất được danh sách công ty nhập khẩu thủy sản thô (tên công ty, số điện thoại, quốc gia, website) từ các trang danh bạ công khai trực tuyến.

---

## 1. Kỹ thuật API Ẩn (Hidden API) trên Trình duyệt

Rất nhiều trang danh bạ doanh nghiệp, trang vàng, hoặc danh sách triển lãm sử dụng cơ chế tải dữ liệu động bằng Javascript. Tức là khi bạn bấm qua trang 2, trang 3, trình duyệt sẽ gửi một truy vấn ngầm đến máy chủ của họ để lấy dữ liệu thô (thường dạng JSON) rồi mới dựng lên giao diện HTML.

Việc cào trực tiếp file JSON này nhanh, sạch và không bao giờ lo bị đổi giao diện HTML làm lỗi code cào.

> [!TIP]
> **Hướng dẫn cách tìm "Long mạch" API Ẩn bằng F12:**
> 1. Truy cập trang danh bạ doanh nghiệp (Ví dụ: danh sách doanh nghiệp thành viên của một hội chợ thủy sản).
> 2. Bấm phím **F12** (hoặc Click chuột phải -> Inspect), chọn tab **Network** (Mạng).
> 3. Bấm bộ lọc **Fetch/XHR** trên tab Network để lọc bớt các file ảnh, CSS, JS thừa.
> 4. Thực hiện một hành động trên trang: Bấm "Next Page" (Trang sau) hoặc nhập từ khóa tìm kiếm (ví dụ: `shrimp`).
> 5. Quan sát danh sách request xuất hiện ở cột trái. Tìm kiếm các request trả về dữ liệu dạng JSON (có cấu trúc dấu ngoặc nhọn `{ }` hoặc ngoặc vuông `[ ]`).
> 6. Click chuột phải vào request đó -> Chọn **Copy -> Copy as cURL (bash)**. Bản copy này chứa đầy đủ URL, header, cookie để giả lập trình duyệt trên n8n.

---

## 2. Thực chiến cấu hình Node n8n

### A. Cấu hình HTTP Request Node
Sử dụng HTTP Request để gọi dữ liệu. Nếu trang web chặn bot, ta cần nhét cookie và `User-Agent` lấy được từ bước F12 vào phần Header của Node.

- **Method:** GET
- **URL:** `https://api.directoryseafood.com/v1/search?q=frozen+shrimp&page=1`
- **Headers:**
  - `User-Agent`: `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36...`
  - `Accept`: `application/json`
  - `Referer`: `https://directoryseafood.com/`

### B. Cấu hình HTML Node (Khi không có API ẩn - Cào HTML thuần)
Nếu trang danh bạ dựng HTML tĩnh từ server, ta dùng node **HTML (Extract HTML)** để bóc tách thông tin dựa vào cấu trúc CSS Selector.

| Thông tin cần lấy | CSS Selector mẫu | Thuộc tính lấy (Attribute) |
| :--- | :--- | :--- |
| **Tên công ty** | `.company-card h3.title` | `text` |
| **Website doanh nghiệp** | `.company-card a.website-link` | `href` |
| **Số điện thoại** | `.company-card span.phone-number` | `text` |

### C. Chuẩn hóa và lọc dữ liệu (Data Cleaning)
Dữ liệu cào về thường chứa nhiều rác hoặc website bị thiếu định dạng (ví dụ: có công ty ghi `www.seafood.com`, công ty khác ghi `http://seafood.com`).

Chúng ta kéo một node **Code (Javascript)** trong n8n để chuẩn hóa website về dạng domain sạch (ví dụ: `seafood.com`). Đây là bước cực kỳ quan trọng vì ở Buổi 3, chúng ta sẽ gọi API qua domain sạch này để tìm email người quyết định.

#### 💻 Đoạn code JavaScript chuẩn hóa domain trong n8n:
```javascript
// Nạp toàn bộ dữ liệu đầu vào từ Node trước
const items = $input.all();

for (let item of items) {
  let web = item.json.website || '';
  if (web) {
    // Xóa http://, https://, www. và các ký tự chéo phía sau
    let cleanDomain = web.toLowerCase()
      .replace(/^(https?:\/\/)?(www\.)?/, '')
      .split('/')[0]
      .trim();
    item.json.clean_domain = cleanDomain;
  } else {
    item.json.clean_domain = '';
  }
}

// Trả về dữ liệu đã làm sạch để đi tiếp sang node sau
return items;
```

> [!WARNING]
> **Lưu ý phòng tránh bị chặn IP (Anti-scraping):**
> Khi cào hàng loạt trang web, nếu bạn gửi hàng trăm request cùng 1 giây từ cùng 1 IP, hệ thống bảo vệ (Cloudflare, AWS Shield) của họ sẽ khóa IP của bạn ngay lập tức. Trong n8n HTTP Request node, hãy bật tùy chọn **"Split Into Batches"** (Chia thành nhiều đợt) và thêm độ trễ (Delay) ít nhất **1 - 3 giây** giữa mỗi request.

---

## 🧪 Bài Thực Hành (Lab 2)

### Mục tiêu:
Xây dựng thành công một workflow n8n hoàn chỉnh để cào thông tin của một trang danh bạ HTML tĩnh và làm sạch dữ liệu domain.

### Các bước thực hiện:
1. **Thiết lập n8n**:
   - Mở n8n và tạo một workflow trống mới.
   - Thêm node **On clicking 'Execute Workflow'** làm trigger.
2. **Cào dữ liệu**:
   - Thêm node **HTTP Request**. Chọn Method `GET`. URL sử dụng đường link thử nghiệm: `https://raw.githubusercontent.com/colinhuang-ai/test-data/main/seafood-directory.html` (trang giả lập danh bạ thủy sản).
   - Tiếp sau đó, kết nối vào node **HTML** (Extract HTML).
   - Trong cấu hình Node HTML, chọn source data là `data` (phản hồi từ HTTP Request).
   - Thiết lập quy tắc trích xuất:
     - Key `company_name`: CSS Selector `.company-item h3`, Attribute `text`, Return value `All matching elements`.
     - Key `website`: CSS Selector `.company-item a.site`, Attribute `href`, Return value `All matching elements`.
3. **Làm sạch dữ liệu**:
   - Kéo node **Code** (Javascript). Dán đoạn mã chuẩn hóa domain mẫu phía trên vào phần code của n8n.
4. **Chạy thử nghiệm (Execute Node)**:
   - Nhấp vào nút "Execute Workflow". Đảm bảo kết quả đầu ra hiển thị trường `clean_domain` là các tên miền sạch (ví dụ: `oceanstar.com` thay vì `http://www.oceanstar.com/index.html`).

---

## 📝 Trắc Nghiệm (Quiz 2)

### Câu 1: Ưu điểm lớn nhất của kỹ thuật "API ẩn" (Hidden API) so với cào HTML thông thường là gì?
- A. Tốc độ tải trang nhanh hơn trên trình duyệt.
- B. Lấy trực tiếp dữ liệu dạng cấu trúc JSON, không phụ thuộc vào giao diện HTML nên hạn chế lỗi khi trang web thay đổi giao diện.
- C. Vượt qua được mọi loại tường lửa chống cào IP (Cloudflare).

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**
Khi sử dụng API ẩn, bạn lấy được dữ liệu gốc dạng JSON có cấu trúc rõ ràng. Bạn không cần viết CSS Selector phức tạp để trích xuất chữ và nếu trang web thay đổi thiết kế màu sắc/bố cục, cấu trúc JSON ngầm thường vẫn được giữ nguyên.
</details>

### Câu 2: Trong tab Network của F12 Developer Tools, bộ lọc nào giúp chúng ta chỉ hiển thị các truy vấn AJAX lấy dữ liệu động?
- A. Doc
- B. Img
- C. Fetch/XHR

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**
Bộ lọc Fetch/XHR (XMLHttpRequest) lọc ra các yêu cầu tải dữ liệu động bằng javascript từ phía client-side đến máy chủ, giúp tìm ra "long mạch" của các API ẩn dễ dàng hơn.
</details>

### Câu 3: Để tránh bị khóa địa chỉ IP do gửi quá nhiều yêu cầu cào dữ liệu trong thời gian ngắn, bạn nên cấu hình gì trên n8n?
- A. Tăng dung lượng RAM của máy chủ chạy n8n.
- B. Sử dụng tùy chọn "Split Into Batches" kết hợp thêm node "Wait" (Delay) để tạo khoảng nghỉ giữa các lượt cào.
- C. Sử dụng phương thức gửi POST thay vì GET.

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**
Bằng cách chia dữ liệu thành từng nhóm nhỏ (Batches) và tạo thời gian chờ (Delay/Wait) từ 1-3 giây giữa các nhóm, hệ thống máy chủ của đối tác sẽ xem bạn giống như người dùng bình thường lướt web, giảm thiểu nguy cơ bị chặn IP.
</details>
