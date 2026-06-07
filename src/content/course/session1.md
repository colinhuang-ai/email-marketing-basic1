---
title: "Buổi 1: Chiến thuật Định vị Khách hàng B2B Ngành Tôm & Chuẩn bị \"Vũ khí\""
description: "Xác định chân dung nhà nhập khẩu tôm đông lạnh quốc tế và cấu hình hệ thống gửi email outbound tránh spam."
session: "Buổi 1"
badge: "Hạ tầng & Định vị"
badgeType: "cyan"
order: 1
---

Chào mừng bạn đến với buổi học đầu tiên của khóa học thực chiến tự động hóa gửi thư chào hàng tôm đông lạnh B2B.

Ngành thủy sản, đặc biệt là tôm đông lạnh xuất khẩu, có tệp khách hàng rất đặc thù bao gồm: Nhà nhập khẩu chuyên nghiệp (Importers), Nhà phân phối thực phẩm (Distributors), Chuỗi siêu thị (Supermarket Chains) và Nhà máy chế biến thực phẩm nước ngoài.

Do đó, chiến thuật tiếp cận và chuẩn bị kỹ thuật phải cực kỳ chuẩn xác ngay từ đầu.

---

## 1. Tư duy Target ngành Thủy sản: Chân dung người mua B2B

Khác với việc bán hàng B2C, người quyết định mua tôm đông lạnh số lượng container không phải là người dùng cuối, mà là các pháp nhân thương mại. Gửi email chào hàng đến hòm thư chung như `info@company.com` hoặc `sales@company.com` sẽ bị bộ phận lọc spam hoặc lễ tân bỏ qua ngay lập tức.

Bạn cần tiếp cận trực tiếp các đối tượng sau:
- **Purchasing Manager / Buyer (Trưởng phòng thu mua / Người mua hàng):** Đây là mục tiêu quan trọng nhất. Họ là người trực tiếp chịu trách nhiệm tìm nguồn cung, thương lượng giá FOB/CIF và so sánh chất lượng.
- **Sourcing Director / Supply Chain Manager (Giám đốc nguồn cung / Quản lý chuỗi cung ứng):** Người quản trị dòng chảy sản phẩm và duyệt các nhà cung cấp mới đạt tiêu chuẩn chất lượng (chứng chỉ BRC, ASC, HACCP).
- **CEO / Owner (Giám đốc / Chủ sở hữu):** Phù hợp với các công ty nhập khẩu hoặc nhà phân phối thủy sản quy mô vừa và nhỏ (dưới 50 nhân sự), nơi người đứng đầu trực tiếp tham gia đàm phán thương vụ lớn.

> [!NOTE]
> **Phân biệt các nhóm khách hàng mục tiêu:**
> - **Importers (Nhà nhập khẩu chuyên nghiệp):** Mua số lượng lớn, phân phối lại hoặc tự sơ chế. Biên lợi nhuận mỏng hơn nhưng sản lượng đi đều theo container.
> - **Foodservice Distributors (Nhà phân phối dịch vụ thực phẩm):** Cung ứng cho chuỗi nhà hàng, khách sạn lớn. Yêu cầu tôm đông lạnh chia size tiện lợi và đóng gói IQF tốt.
> - **Supermarket Chains (Chuỗi siêu thị):** Mua trực tiếp nếu lượng tiêu thụ cực lớn. Yêu cầu khắt khe nhất về chứng chỉ bền vững (ASC, BRC, MSC).

---

## 2. Chiến thuật Săn lùng Dữ liệu Khách hàng mục tiêu

Để n8n cào được dữ liệu chất lượng ở các buổi học sau, ta cần định hình nguồn dữ liệu thô (raw data directories).

### Nguồn 1: Danh bạ Hiệp hội Thủy sản quốc tế
Các doanh nghiệp nhập khẩu thủy sản uy tín thường tham gia các hiệp hội thương mại của nước sở tại để khẳng định vị thế.
- **Mỹ:** National Fisheries Institute (NFI) - [aboutseafood.com](https://www.aboutseafood.com). Đây là hiệp hội lớn nhất Hoa Kỳ.
- **Châu Âu:** AIPCE-CEP (Hiệp hội các nhà nhập khẩu, chế biến thủy sản EU).
- **Trung Quốc:** CAPPMA (China Aquatic Products Processing and Marketing Alliance).

### Nguồn 2: Dữ liệu Hải quan quốc tế qua mã HS Code
Đây là nguồn dữ liệu **"vàng ròng"** vì nó thể hiện lịch sử giao dịch thực tế của doanh nghiệp: Ai đã mua tôm, mua từ quốc gia nào, tần suất bao nhiêu.
- **Mã HS Code Tôm đông lạnh:** `030617` (Tôm thẻ chân trắng, tôm sú... đông lạnh).
- **Trang web Customs Data:** Sử dụng các dịch vụ như *ImportGenius, Panjiva, Volza, hoặc Trademo*.
- **Khai thác:** Tìm kiếm các vận đơn (Bill of Lading) có chứa mã `030617` ở quốc gia đích (ví dụ: Mỹ). Lọc ra danh sách **Consignee (Người nhận hàng)**. Đó chính là những nhà nhập khẩu tôm thực tế đang mua từ Ấn Độ, Ecuador hay Việt Nam.

---

## 3. Setup hạ tầng Email Outbound: Xây dựng "Vũ khí"

**Nguyên tắc cốt lõi:** Không bao giờ dùng tên miền chính (main domain) như `seafood-company.com` để gửi Cold Email hàng loạt. Nếu bị đánh dấu Spam quá nhiều, tên miền chính của bạn sẽ bị đưa vào danh sách đen (Blacklist), ảnh hưởng đến toàn bộ email làm việc nội bộ và giao dịch hiện tại.

### Bước 1: Mua Domain phụ (Lookalike Domain)
Mua các tên miền phụ có liên quan đến tên miền chính. Ví dụ:
- Domain chính: `vietshrimp.com`
- Domain phụ đề xuất (Gửi Outbound): `vietshrimpexport.com` / `vietshrimp-b2b.com`

### Bước 2: Cấu hình kỹ thuật DNS (SPF, DKIM, DMARC)
Các bộ lọc của Google, Outlook hay Yahoo sẽ kiểm tra 3 bản ghi DNS sau để xác minh bạn không giả mạo email. Nếu thiếu hoặc cấu hình sai, thư sẽ bay thẳng vào mục Spam hoặc bị từ chối nhận (Bounce).

#### 📋 Bản cấu hình DNS mẫu (Ví dụ sử dụng Google Workspace)
1. **SPF (Sender Policy Framework):** Cho biết máy chủ nào được phép gửi thư dưới tên miền của bạn.
   - **Loại:** TXT
   - **Host/Name:** `@`
   - **Giá trị:** `v=spf1 include:_spf.google.com ~all`

2. **DKIM (DomainKeys Identified Mail):** Chữ ký điện tử xác thực nội dung thư không bị thay đổi trên đường truyền.
   - **Loại:** TXT
   - **Host/Name:** `google._domainkey`
   - **Giá trị:** `v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQ...` (Lấy mã từ trang Admin của Google Workspace)

3. **DMARC (Domain-based Message Authentication, Reporting):** Chỉ thị cho máy chủ nhận cách xử lý nếu thư không vượt qua SPF hoặc DKIM.
   - **Loại:** TXT
   - **Host/Name:** `_dmarc`
   - **Giá trị:** `v=DMARC1; p=quarantine; pct=100; rua=mailto:dmarc-reports@vietshrimpexport.com`

### Bước 3: Quy trình Warm-up (Làm nóng) Email tự động
Một tài khoản email mới tinh không thể gửi ngay 50-100 thư một ngày. Bạn cần "làm nóng" tài khoản từ từ.
- **Cơ chế Warm-up:** Hệ thống tự động (ví dụ: *Instantly.ai, Lemlist hoặc Warmy.io*) sẽ kết nối tài khoản email của bạn vào một mạng lưới hàng ngàn tài khoản email khác. Chúng tự động gửi thư chéo cho nhau, tự mở thư, đánh dấu "Không phải spam" và trả lời tự động.
- **Thời gian tối thiểu:** Chạy warm-up tự động liên tục trong **2 - 3 tuần** trước khi gửi chiến dịch thực tế đầu tiên.
- **Tỷ lệ gửi đề xuất:** Bắt đầu từ 2-5 email/ngày, tăng dần tối đa 30-40 email/ngày cho mỗi hòm thư để đảm bảo an toàn tuyệt đối.

---

## 🧪 Bài Thực Hành (Lab 1)

### Mục tiêu:
1. Xác định được 3 nhà nhập khẩu tôm đông lạnh lớn tại Mỹ thông qua dữ liệu HS Code.
2. Thiết lập đúng cấu hình SPF và DMARC cho một domain thử nghiệm.

### Các bước thực hiện:
1. **Tra cứu HS Code**:
   - Truy cập vào trang web dữ liệu hải quan miễn phí (ví dụ: [Volza](https://www.volza.com) hoặc [Zauba](https://www.zauba.com)).
   - Nhập mã HS Code `030617` vào ô tìm kiếm.
   - Lọc quốc gia nhận hàng là **United States**.
   - Ghi lại tên của 3 công ty nhập khẩu xuất hiện nhiều nhất trong danh sách.
2. **Cấu hình DNS giả lập**:
   - Truy cập vào tài khoản quản trị tên miền của bạn (ví dụ: Cloudflare, Namecheap hoặc GoDaddy).
   - Vào phần **DNS Settings** (Cấu hình DNS).
   - Thêm bản ghi TXT cho SPF: Host `@`, Value `v=spf1 include:_spf.google.com ~all`.
   - Thêm bản ghi TXT cho DMARC: Host `_dmarc`, Value `v=DMARC1; p=quarantine; pct=100`.
   - Chụp ảnh màn hình cấu hình để chuẩn bị đối chiếu kết quả.

---

## 📝 Trắc Nghiệm (Quiz 1)

### Câu 1: Tại sao chúng ta không nên sử dụng tên miền chính (main domain) của công ty để gửi Cold Email hàng loạt?
- A. Chi phí đăng ký email trên tên miền chính đắt hơn tên miền phụ.
- B. Tránh việc tên miền chính bị đánh dấu spam (Blacklist), làm ảnh hưởng tới email giao tiếp nội bộ và giao dịch thương mại hằng ngày.
- C. Các bộ lọc spam của Google không cho phép gửi thư hàng loạt từ tên miền chính.

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**
Khi gửi Cold Email hàng loạt, khả năng bị khách hàng báo cáo spam là có. Nếu dùng tên miền phụ, nếu bị phạt và blacklist thì chỉ ảnh hưởng đến tên miền phụ đó, tên miền chính chứa các email liên lạc quan trọng của công ty vẫn hoàn toàn an toàn.
</details>

### Câu 2: Mã HS Code nào đại diện cho sản phẩm Tôm đông lạnh xuất khẩu?
- A. 030617
- B. 030611
- C. 160521

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: A.**
Mã HS Code `030617` đại diện cho nhóm tôm đông lạnh (thẻ chân trắng, tôm sú, tôm sắt...), đây là mã khóa quan trọng nhất để tra cứu lịch sử mua bán hải quan quốc tế.
</details>

### Câu 3: Bản ghi DNS nào sau đây có chức năng xác định danh sách các máy chủ được phép đại diện gửi thư từ tên miền của bạn?
- A. DMARC
- B. DKIM
- C. SPF

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**
SPF (Sender Policy Framework) là bản ghi DNS dạng TXT liệt kê danh sách IP/Domain của máy chủ được cấp quyền gửi thư dưới danh nghĩa tên miền của bạn.
</details>
