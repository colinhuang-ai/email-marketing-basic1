---
title: "Buổi 4: Soạn Thảo Nội Dung Chào Hàng Cá Nhân Hóa & Thiết Lập Luồng n8n"
description: "Xây dựng chiến dịch cold email cá nhân hóa cho từng quốc gia và cấu hình n8n gửi thư giãn cách tránh spam."
session: "Buổi 4"
badge: "Copywriting & Gửi mail"
badgeType: "cyan"
order: 4
---

Chào mừng bạn đến với Buổi 4. Lúc này chúng ta đã có danh sách email cá nhân chất lượng của các Trưởng phòng thu mua.

Bây giờ là lúc chúng ta biến danh sách đó thành các phản hồi hợp tác thực tế thông qua những bức thư chào hàng sắc bén và hệ thống gửi tự động giãn cách.

---

## 1. Nghệ thuật viết Cold Email ngành B2B Xuất Khẩu Thủy Sản

Trưởng phòng thu mua của các tập đoàn siêu thị hoặc nhà phân phối lớn nhận hàng chục email chào hàng mỗi ngày. Để thư của bạn không bị xóa trong 3 giây đầu, nội dung cần đi thẳng vào vấn đề và chứng minh bạn có thứ họ đang cần:

- **Tiêu đề ngắn gọn, rõ ràng (Subject Line):** Không giật tít, không dùng từ ngữ quảng cáo. Nên đưa trực tiếp chủng loại tôm và chứng chỉ vào tiêu đề. Ví dụ: *"Frozen Vannamei Shrimp Supply for [Company] - ASC/BRC Certified"*.
- **Chủng loại & Size (Specs):** Người mua tôm luôn quan tâm đến loại tôm (Vannamei - Tôm thẻ chân trắng hay Black Tiger - Tôm sú) và kích cỡ (Size: 16/20, 21/25, 26/30, 31/40 con/lb).
- **Chứng chỉ chất lượng (Certifications):** Đây là tấm vé thông hành bắt buộc đối với thị trường khó tính. Hãy nêu rõ nếu nhà máy của bạn đạt chứng chỉ **ASC, BRC, IFS, HACCP** hoặc **BAP (3/4 sao)**.
- **Điều kiện thương mại (Incoterms):** Đề xuất giá FOB (cảng nội địa, ví dụ: FOB Ho Chi Minh) hoặc CIF (cảng đích của họ, ví dụ: CIF Rotterdam).

> [!WARNING]
> **Quy tắc vàng: Không bán hàng ở email đầu tiên!**
> Mục tiêu duy nhất của email chào hàng đầu tiên (First Outreach) là **kích thích sự tò mò và nhận được phản hồi**. Đừng gửi bảng giá chi tiết hàng chục trang hay bắt họ ký hợp đồng. Chỉ cần kết thúc bằng một câu hỏi gợi mở (Call to Action) như: *"Bên bạn có muốn nhận mẫu thử miễn phí hoặc bảng giá FOB cập nhật tuần này không?"*

---

## 2. Thiết lập Template động trong n8n

Trong luồng n8n, khi nhận dữ liệu từ các Node trước bao gồm: `first_name`, `company_name`, `email`, và quốc gia. Ta sử dụng cú pháp biểu thức (Expression) của n8n để cá nhân hóa nội dung thư.

#### 💻 Mẫu cấu trúc HTML Template động trong n8n:
```html
<p>Hi {{ $json.first_name || 'Purchasing Team' }},</p>

<p>I noticed that {{ $json.company_name }} is a prominent seafood importer in {{ $json.country || 'Europe' }}.</p>

<p>We are a certified Vietnamese seafood processor specializing in frozen <strong>Vannamei and Black Tiger shrimp</strong> (sizes 21/25 to 51/60). Our facility holds <strong>ASC and BRC</strong> certificates, ensuring compliance with global standards.</p>

<p>Would you be open to receiving a quick price catalog for CIF {{ $json.target_port || 'your local port' }}?</p>
```

---

## 3. Cấu hình SMTP / Gmail Node trong n8n an toàn

Sau khi tạo được HTML nội dung động, ta kéo node **Gmail** hoặc **Microsoft Outlook** hoặc **SMTP** để tiến hành gửi mail đi.

### Kỹ thuật tránh Spam Filter khi gửi tự động:
1. **Độ trễ giãn cách (Send Throttling):** Tuyệt đối không gửi hàng loạt email cùng một lúc. Hãy cấu hình n8n gửi cách nhau từ **120 đến 300 giây** cho mỗi email. Điều này giúp tài khoản email hoạt động giống như một con người đang gõ tay thật.
2. **Giới hạn sản lượng (Daily limits):** Mỗi hòm thư phụ của Google Workspace chỉ nên gửi tối đa **30 - 45 email/ngày**. Nếu bạn muốn gửi 500 email/ngày, hãy chia đều ra 12-15 tài khoản phụ khác nhau và cho n8n xoay vòng (Rotate) tài khoản gửi.
3. **Tránh đính kèm file (No Attachments in first email):** Đừng đính kèm file báo giá dạng PDF hay ảnh chụp nhà máy nặng nề vào bức thư đầu tiên. Các thuật toán quét của Google sẽ coi đó là virus/malware và chặn hòm thư của bạn.

---

## 🧪 Bài Thực Hành (Lab 4)

### Mục tiêu:
Thiết lập thành công luồng gửi email tự động trên n8n có tích hợp cá nhân hóa nội dung và độ trễ ngẫu nhiên để tránh bị bộ lọc spam quét.

### Các bước thực hiện:
1. **Tạo dữ liệu đầu vào**:
   - Thêm node **Code** trong n8n để tạo ra mảng chứa 3 khách hàng giả lập có các trường: `first_name`, `company_name`, `email` (sử dụng email phụ của bạn để test), `country`.
2. **Tạo nội dung thư**:
   - Thêm node **Set** (hoặc Edit Fields) để tạo trường `email_subject` và `email_body_html` sử dụng biểu thức động. 
   - Điền nội dung thư tiếng Anh mẫu ở trên vào, sử dụng cú pháp `{{ $json.first_name }}` để điền tên động.
3. **Cấu hình gửi và delay**:
   - Kéo node **Split In Batches** để chia danh sách gửi thành từng nhóm gồm **1** item một.
   - Kết nối với node **Gmail** (hoặc **SMTP**). Đăng nhập bằng tài khoản email phụ. Đặt người nhận là `{{ $json.email }}` và nội dung HTML là `{{ $json.email_body_html }}`.
   - Nối đầu ra của node gửi thư vào một node **Wait** (Delay). Cấu hình thời gian chờ là `2` phút (trong lúc test có thể đặt 10 giây).
   - Nối đầu ra của node Wait quay trở lại đầu vào của node **Split In Batches** để tạo vòng lặp (Loop) cho đến khi hết danh sách.
4. **Thực thi**:
   - Chạy workflow và kiểm tra hòm thư nhận xem thư có hiển thị đúng tên và định dạng HTML hay không.

---

## 📝 Trắc Nghiệm (Quiz 4)

### Câu 1: Yếu tố nào sau đây là quan trọng nhất cần xuất hiện trong tiêu đề của một Cold Email chào hàng tôm xuất khẩu?
- A. Cam kết giảm giá 50% cho đơn hàng đầu tiên.
- B. Chủng loại tôm (Vannamei/Black Tiger) và chứng chỉ chất lượng quốc tế (ASC/BRC).
- C. Lời chào xã giao thân mật dài dòng.

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**
Người thu mua thủy sản quốc tế rất bận và thực tế. Nhìn thấy loại sản phẩm (Vannamei/Black Tiger) và chứng chỉ (ASC/BRC) ngay tại tiêu đề sẽ giúp họ xác định được ngay nhà cung cấp có đáp ứng được tiêu chuẩn nhập khẩu của họ hay không.
</details>

### Câu 2: Tại sao việc đính kèm file PDF báo giá chi tiết (Price List) nặng nề trong email tiếp cận đầu tiên lại là một sai lầm?
- A. Tốn tiền băng thông của máy chủ gửi thư.
- B. Các hệ thống quét thư của Google/Outlook cực kỳ nhạy cảm với file đính kèm từ người gửi lạ, dễ dàng ném email của bạn vào hộp thư Spam.
- C. Đối tác sẽ copy báo giá của bạn gửi cho đối thủ cạnh tranh.

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**
Gửi file đính kèm ngay trong lần đầu liên hệ là tín hiệu spam điển hình. Hãy giữ email đầu tiên thật nhẹ nhàng, chỉ toàn chữ thuần và tập trung vào việc kích thích họ phản hồi xin báo giá.
</details>

### Câu 3: Khoảng thời gian giãn cách (Delay) khuyến nghị giữa mỗi lần gửi email tự động trên n8n để tránh bị Google cắm cờ gửi thư spam là bao nhiêu?
- A. Gửi liên tục không cần chờ (0 giây).
- B. Từ 2 đến 5 phút (120 - 300 giây).
- C. Chờ đúng 24 tiếng.

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**
Giãn cách từ 2-5 phút giúp hành vi gửi thư của hệ thống giống như hành vi soạn thảo và gửi thư của con người thực tế, bảo vệ an toàn cho độ uy tín của tên miền gửi thư.
</details>

---

> [!TIP]
> **Bộ công cụ thực hành:**
> Bạn có thể sử dụng công cụ **B2B Cold Email Generator** được tích hợp ở phía dưới trang này để thực hành soạn thảo mẫu thư chào hàng tôm đông lạnh chuẩn quốc tế.
