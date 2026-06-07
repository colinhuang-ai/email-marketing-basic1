---
title: "Bonus: 3 Chiến thuật Săn Tìm Khách Hàng B2B Ngành Tôm Đông Lạnh"
description: "Các chiến thuật săn email nhà nhập khẩu thủy sản bách phát bách trúng: cào dữ liệu triển lãm hội chợ, LinkedIn kết hợp Apollo và nhắm chọn theo chứng chỉ chất lượng."
session: "Bonus"
badge: "Nâng cao"
badgeType: "coral"
order: 6
---

Chào mừng bạn đến với chương bổ sung. 

Đối với ngành xuất khẩu thủy sản nói chung và tôm đông lạnh nói riêng, việc có được tệp danh sách khách hàng chính xác quyết định đến 80% sự thành công của chiến dịch.

Dưới đây là 3 chiến thuật săn tìm địa chỉ liên hệ của các đối tác nhập khẩu "nét" nhất được các chuyên gia xuất khẩu áp dụng hiệu quả.

---

## 1. Chiến thuật Hội chợ Triển lãm (Exhibition Scraping)

Các doanh nghiệp nhập khẩu, bán buôn và chuỗi siêu thị thủy sản lớn trên thế giới đều đặn tham gia các hội chợ triển lãm chuyên ngành thường niên để tìm kiếm nhà cung cấp mới. Danh sách các đơn vị trưng bày (Exhibitor List) hoặc khách tham quan đăng ký luôn được ban tổ chức cập nhật công khai trên website hội chợ.

### Các hội chợ thủy sản lớn nhất thế giới cần cào:
- **Seafood Expo North America (Boston, Mỹ):** Nơi quy tụ toàn bộ các nhà nhập khẩu lớn nhất khu vực Bắc Mỹ.
- **Seafood Expo Global (Barcelona, Tây Ban Nha):** Hội chợ thủy sản lớn nhất hành tinh, tập trung toàn bộ các nhà mua hàng từ EU, Trung Đông và châu Á.
- **China Fisheries & Seafood Expo (Thanh Đảo, Trung Quốc):** Cửa ngõ để cào thông tin các nhà nhập khẩu tôm của thị trường tỷ dân.

> [!TIP]
> **Cách cào bằng n8n:**
> Hầu hết website của các hội chợ này sử dụng hệ thống lọc gian hàng động (Exhibitor Directory). Hãy dùng **F12 Network** (đã học ở Buổi 2) để bắt API ẩn của trang danh bạ hội chợ đó. Thông thường bạn sẽ lấy được trọn vẹn danh sách: Tên công ty, Website, Số điện thoại, Số gian hàng (Booth), thậm chí là email của người đại diện đăng ký gian hàng mà không cần click tay từng trang.

---

## 2. Chiến thuật LinkedIn kết hợp Apollo API

LinkedIn là mạng xã hội công việc lớn nhất thế giới, nơi các Purchasing Manager (Trưởng phòng mua hàng) và Food Buyer (Người mua hàng thực phẩm) cập nhật trạng thái làm việc thực tế.

### Quy trình săn email 3 bước:
1. **Bước 1: Tìm kiếm trên LinkedIn:** Sử dụng cú pháp tìm kiếm nâng cao (Boolean Search) để lọc ra đúng đối tượng mục tiêu. Ví dụ nhập vào ô tìm kiếm LinkedIn:
   `"Purchasing Manager" AND ("Seafood" OR "Frozen Food" OR "Shrimp")`
   Lọc theo Địa lý (Location) là các thị trường mục tiêu như *United States, Spain, Japan*.
2. **Bước 2: Lấy Link trang cá nhân (LinkedIn URL):** Thu thập link LinkedIn của những người này (Ví dụ: `https://www.linkedin.com/in/john-smith-seafood-buyer`). Bạn có thể dùng extension trình duyệt để cào hàng loạt link này ra file Excel/CSV.
3. **Bước 3: Cho n8n gọi Apollo API bóc email:** Nạp danh sách link LinkedIn này vào n8n. Cấu hình HTTP Request gọi đến API match người dùng của Apollo. Apollo sẽ dùng link LinkedIn đó đối chiếu vào cơ sở dữ liệu của họ để trả về email công việc chính xác của người đó.

#### 💻 Cấu hình API Match nhân sự qua LinkedIn URL trong n8n:
- **Method:** POST
- **URL:** `https://api.apollo.io/v1/people/match`
- **Body (JSON):**
```json
{
  "api_key": "YOUR_APOLLO_API_KEY",
  "linkedin_url": "={{ $json.linkedin_url }}"
}
```

---

## 3. Chiến thuật Nhắm chọn theo Chứng chỉ (Certifications)

Thị trường tôm cao cấp (đặc biệt là EU và Bắc Mỹ) có yêu cầu kiểm soát chất lượng cực kỳ nghiêm ngặt. Các nhà nhập khẩu lớn chỉ mua hàng của các nhà máy đạt chứng chỉ phát triển bền vững và an toàn thực phẩm quốc tế. Do đó, các nhà phân phối cũng trưng bày các chứng chỉ họ đạt được hoặc yêu cầu đối tác đạt được lên website.

### Các chứng chỉ cốt lõi:
- **ASC (Aquaculture Stewardship Council):** Chứng chỉ nuôi trồng thủy sản bền vững. Phổ biến nhất tại thị trường châu Âu.
- **BRCGS (British Retail Consortium):** Tiêu chuẩn của Hiệp hội Bán lẻ Anh Quốc. Cần thiết khi bán cho siêu thị châu Âu.
- **BAP (Best Aquaculture Practices):** Rất được ưa chuộng tại thị trường Mỹ.

### Cách triển khai:
1. Truy cập trực tiếp vào các trang tìm kiếm nhà cung cấp/nhà phân phối chính thức của tổ chức cấp chứng chỉ (Ví dụ: Trang tra cứu danh sách doanh nghiệp đạt chứng chỉ ASC tại [asc-aqua.org](https://www.asc-aqua.org)).
2. Cào toàn bộ danh sách các đơn vị thương mại (Trader/Distributor) đã được cấp chứng chỉ ở nước ngoài.
3. Đưa danh sách này vào n8n để chạy luồng quét email quyết định ở Buổi 3. Những công ty này đã có sẵn chứng chỉ, nên khi bạn viết cold email nhấn mạnh vào việc nhà máy của bạn đạt ASC/BRC, tỷ lệ phản hồi và chốt đơn sẽ cực kỳ cao vì hai bên khớp nhu cầu tiêu chuẩn.

---

## 🧪 Bài Thực Hành (Lab Bonus)

### Mục tiêu:
Tìm kiếm và trích xuất danh sách 5 nhà nhập khẩu tại châu Âu đạt tiêu chuẩn chất lượng bền vững thông qua cổng đăng kiểm ASC.

### Các bước thực hiện:
1. **Tìm kiếm dữ liệu**:
   - Truy cập trang web tra cứu chính thức của ASC: [asc-aqua.org](https://www.asc-aqua.org) hoặc trực tiếp vào cơ sở dữ liệu nhà cung cấp đạt chứng chỉ.
   - Thiết lập bộ lọc: **Country** là *Netherlands* hoặc *Spain*, **Product Group** chứa *Shrimp* (hoặc *Crustaceans*), và **Certificate Type** là *Chain of Custody (CoC) - Trader/Distributor*.
   - Xuất kết quả hoặc ghi lại tên 5 doanh nghiệp cùng địa chỉ website của họ.
2. **Khai thác thông tin liên hệ**:
   - Nhập tên miền (domain) của các doanh nghiệp này vào công cụ Hunter.io/Apollo.io của bạn.
   - Tìm ra thông tin email của Purchasing/Sourcing Manager.
   - Chuẩn bị một email nháp có đề cập trực tiếp đến việc: *"Chúng tôi thấy bên bạn đạt chứng chỉ ASC Trader, nhà máy tôm thẻ của chúng tôi tại Việt Nam cũng đã đạt chứng chỉ ASC..."*

---

## 📝 Trắc Nghiệm (Quiz Bonus)

### Câu 1: Tại sao cào danh sách Exhibitor (đơn vị triển lãm) tại các hội chợ lớn như Boston Seafood Expo lại có tỷ lệ khách hàng mục tiêu chính xác cao nhất?
- A. Ban tổ chức hội chợ bắt buộc mọi người đăng ký email thật.
- B. Do các doanh nghiệp bỏ tiền thuê gian hàng tham gia triển lãm chắc chắn là những đơn vị đang hoạt động tích cực, có ngân sách lớn và nhu cầu giao thương thực sự.
- C. Do các email trên trang triển lãm đều được mã hóa chống spam.

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**
Việc tham gia trưng bày tại các hội chợ quốc tế tốn hàng ngàn tới chục ngàn USD. Những đơn vị này là những nhà phân phối, nhập khẩu, bán buôn đầu ngành đang có nhu cầu tìm nguồn hàng mới để tối ưu chuỗi cung ứng của họ.
</details>

### Câu 2: Tìm kiếm khách hàng theo Chứng chỉ (Certifications) như ASC giúp ích gì cho Cold Email?
- A. Giúp nội dung email của bạn tự động được bộ lọc Google đánh dấu là email quan trọng.
- B. Giúp email đi thẳng vào trọng tâm tiêu chuẩn của khách hàng, tạo sự tương đồng và lòng tin tối đa ngay trong thư tiếp cận đầu tiên.
- C. Giúp bạn không cần trả phí khi gọi API của Apollo.

<details>
<summary>🔑 Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**
Các nhà phân phối lớn yêu cầu tôm đạt chứng chỉ BRC/ASC. Nhắm chọn đúng tệp khách hàng này và giới thiệu bạn có chứng chỉ tương thích sẽ lập tức giải quyết được mối lo lớn nhất của họ về kiểm soát chất lượng và tính pháp lý.
</details>
