---
title: "Buổi 3: Chiến thuật Bóc tách Email Người Quyết Định (Decision Makers)"
description: "Sử dụng API Apollo.io và Hunter.io kết hợp các cổng xác thực email để tìm chính xác liên hệ của Trưởng phòng thu mua."
session: "Buổi 3"
badge: "Dữ liệu & API"
badgeType: "green"
order: 3
---

Chào mừng bạn đến với Buổi 3. Ở buổi trước, chúng ta đã thu thập được danh sách tên miền website (domain) của các doanh nghiệp thủy sản.

Tuy nhiên, nếu gửi email chào hàng vào các hòm thư chung chung dạng `info@` hay `sales@`, khả năng thư của bạn bị bỏ qua là cực kỳ lớn.

Trong buổi học này, chúng ta sẽ kết nối n8n với các API chuyên dụng để bóc tách email cá nhân của những **người có quyền quyết định** mua hàng.

---

## 1. Tại sao KHÔNG nên cào email info@ hay sales@?

Rất nhiều doanh nghiệp Việt Nam khi làm email marketing xuất khẩu thường đi cào các hòm thư công cộng như `info@company.com`, `office@...`, hoặc `sales@...`. Đây là sai lầm:
- **Lễ tân lọc thư:** Hòm thư info@ do bộ phận lễ tân quản lý. Họ sẽ xóa hoặc đánh dấu spam 99% thư chào hàng không mong muốn.
- **Hộp thư rác:** Hòm sales@ chỉ dùng để nhận yêu cầu mua hàng của khách, không bao giờ dùng để nhận chào hàng từ nhà cung cấp khác.
- **Mục tiêu đúng:** Để bán được tôm đông lạnh, bạn cần gửi trực tiếp cho người có quyền quyết định mua hàng (Decision Maker) như **Purchasing Manager, Buyer, Sourcing Director**. Email của họ luôn có cấu trúc cá nhân dạng: `john.smith@seafood-buyer.com`.

---

## 2. Tích hợp API Hunter.io và Apollo.io vào n8n

Thay vì tự mò mẫm trên website, ta sử dụng các cơ sở dữ liệu B2B khổng lồ thông qua API. n8n sẽ tự động nạp danh sách domain sạch từ Buổi 2 và gọi API của các nền tảng này.

### A. Sử dụng API Apollo.io tìm người quyết định
Apollo cung cấp API rất mạnh để tìm kiếm nhân sự theo chức danh công việc (Job Title) và tên miền công ty (Domain).

**Cấu hình Node HTTP Request trong n8n để gọi Apollo:**
- **Method:** POST
- **URL:** `https://api.apollo.io/v1/people/match`
- **Headers:**
  - `Content-Type`: `application/json`
  - `Cache-Control`: `no-cache`
- **Body (JSON):**
```json
{
  "api_key": "YOUR_APOLLO_API_KEY",
  "domain": "={{ $json.clean_domain }}",
  "reveal_personal_emails": true,
  "title_regex": "Purchasing|Sourcing|Buyer|CEO|Owner|Director"
}
```

API Apollo sẽ trả lại kết quả chứa: Họ tên nhân sự, Chức danh chính xác và Địa chỉ email công việc đã mã hóa.

### B. Sử dụng API Hunter.io quét email theo Domain
Nếu không dùng Apollo, Hunter.io là phương án thế thân tuyệt vời để quét toàn bộ email có trên domain và chức vụ của họ.

- **Method:** GET
- **URL:** `https://api.hunter.io/v2/domain-search`
- **Query Parameters:**
  - `domain`: `={{ $json.clean_domain }}`
  - `api_key`: `YOUR_HUNTER_API_KEY`

---

## 3. Quy trình lọc & Verify Email tự động trong n8n

Dù Apollo hay Hunter có độ chính xác cao, vẫn có khoảng 10-15% email đã cũ hoặc nhân sự đó đã nghỉ việc (Email chết). Nếu gửi vào email chết quá nhiều, tỷ lệ **Bounce Rate** tăng cao (trên 3%), Gmail và Outlook sẽ liệt domain gửi thư của bạn vào danh sách Spam và khóa tài khoản.

Do đó, trước khi cho email vào danh sách gửi, bắt buộc phải chạy qua một bước **Email Verification API**.

> [!NOTE]
> **Quy trình tự động verify email qua API MillionVerifier / Debounce:**
> 1. n8n lấy email vừa bóc tách được từ Apollo/Hunter.
> 2. Gọi HTTP Request Node đến API MillionVerifier để kiểm tra tính tồn tại của email.
> 3. MillionVerifier trả về trạng thái email: `ok` (gửi được), `catch_all` (hên xui), `bad` (chết), `unknown`.
> 4. Bật Node **Filter** trong n8n: Chỉ giữ lại những email có trạng thái `ok` (Deliverable). Loại bỏ toàn bộ các email còn lại.

#### 💻 Cấu hình Node HTTP Request verify email (MillionVerifier):
- **Method:** GET
- **URL:** `https://api.millionverifier.com/v3/isValid`
- **Query Parameters:**
  - `api`: `YOUR_MILLIONVERIFIER_API_KEY`
  - `email`: `={{ $json.email }}`
  - `timeout`: `10`

Kết quả trả về sẽ có thuộc tính `result`. Ta cấu hình node tiếp theo (Filter Node) với điều kiện: `result == 'ok'`.

---

## 🧪 Bài Thực Hành (Lab 3)

### Mục tiêu:
Thiết lập luồng n8n tự động gọi API tìm kiếm email từ tên miền và verify chất lượng email để trả về danh sách email "sạch".

### Các bước thực hiện:
1. **Chuẩn bị API Keys**:
   - Đăng ký một tài khoản miễn phí tại Hunter.io và lấy API Key trong mục API.
   - Đăng ký một tài khoản thử nghiệm tại MillionVerifier hoặc Debounce để lấy API Key.
2. **Thiết lập luồng quét trên n8n**:
   - Thêm node **On clicking 'Execute Workflow'**.
   - Thêm node **Code** để tạo dữ liệu giả lập đầu vào (một domain thực tế, ví dụ: `hollis-seafood.com`).
   - Kết nối với node **HTTP Request** để tìm email bằng Hunter API. Cấu hình method `GET`, URL là `https://api.hunter.io/v2/domain-search?domain={{ $json.domain }}&api_key=YOUR_KEY`.
   - Kết nối với node **Item Lists** (hoặc Code node) để biến đổi mảng kết quả `emails` trả về từ Hunter thành các dòng riêng biệt (Flatten).
3. **Tích hợp Verify**:
   - Kết nối tiếp với một node **HTTP Request** để verify từng email nhận được qua MillionVerifier API: `https://api.millionverifier.com/v3/isValid?api=YOUR_KEY&email={{ $json.value }}&timeout=10`.
   - Kéo node **Filter** để lọc điều kiện: chỉ giữ lại các bản ghi có trường `result` bằng `ok`.
4. **Kiểm tra**:
   - Chạy workflow và xem danh sách kết quả đầu ra. Đảm bảo toàn bộ email rác hoặc email lỗi đã bị loại bỏ.

---

## 📝 Trắc Nghiệm (Quiz 3)

### Câu 1: Tại sao việc gửi email vào hòm thư info@ lại đem lại tỷ lệ chuyển đổi cực thấp đối với Cold Email B2B?
- A. Do hòm thư info@ chỉ nhận được tối đa 10 email mỗi ngày.
- B. Do hòm thư này được quản trị bởi bộ phận lễ tân/hành chính, họ thường xóa thư quảng cáo chào hàng và không chuyển tiếp cho Trưởng phòng mua hàng.
- C. Do hòm thư info@ luôn tự động chặn mọi email từ nước ngoài gửi tới.

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**
Hòm thư info@ là bộ mặt công cộng của doanh nghiệp để giải quyết các thắc mắc chung. Người có thẩm quyền ký hợp đồng mua bán container tôm (như Purchasing Manager) không bao giờ đọc hoặc check hòm thư này.
</details>

### Câu 2: Thông số kỹ thuật "Bounce Rate" (tỷ lệ thư bị trả lại do địa chỉ email không tồn tại) nên được giữ ở mức tối đa bao nhiêu để duy trì uy tín tên miền?
- A. Dưới 1%
- B. Dưới 5%
- C. Dưới 10%

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: A.**
Để đảm bảo an toàn tuyệt đối cho hệ thống email gửi đi, bạn nên giữ tỷ lệ Bounce Rate dưới 1% (tối đa không quá 2%). Nếu vượt quá ngưỡng này, các bộ lọc của Google/Outlook sẽ nghi ngờ domain của bạn đang gửi thư rác và đánh dấu spam hàng loạt.
</details>

### Câu 3: API nào sau đây hỗ trợ lọc email trực tiếp theo từ khóa chức danh công việc (Job Title) như "Purchasing Manager"?
- A. MillionVerifier API
- B. Apollo.io Match API
- C. Debounce API

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**
Apollo.io cung cấp cơ sở dữ liệu B2B chi tiết cho phép bạn lọc cụ thể chức vụ của người cần liên hệ (thông qua regex hoặc filter title) để lấy email cá nhân trực tiếp của người đó.
</details>
