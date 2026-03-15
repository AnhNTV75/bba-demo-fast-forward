# Lesson 10 - Page Object Model
## TypeScript 
- Định nghĩa: Là phiên bản nâng cấp của JavaScript(Superset), bổ sung thêm tính năng kiểm tra dữ liệu (Static Typing) ngay trong lúc viết code 
- Ưu điểm so với JavaScript: 
    - Ít lỗi hơn: Phát hiện lỗi ngay khi gõ code thay vì đợi đến lúc chạy mới biết 
    - Gợi ý code (intellisense) tốt: Tự động hiển thị các thuộc tính/ phương thức khả dụng 
    - Dễ bảo trì: Khi đổi tên 1 biến, TS sẽ báo lỗi ở tất cả những chỗ đang dùng biến đó 
- Dùng lệnh 
    - npx tsc <file_path> để biên dịch .ts thành .js
    - sau đó chạy bằng node <file_path>
- Định nghĩa kiểu dữ liệu thông qua type or interface
- Sự khác nhau của type và interface
    - Interface: Chuyên dùng cho đối tượng có khả năng mở rộng bằng cách định nghĩa lại. Thường dùng trong POM
    - Type: Linh hoạt hơn, dùng được cho cả kiểu dữ liệu string, number, union, intersection
- Nhắc lại về class (chút): Dùng để mô hình hoá một đối tượng gồm: 
    - Properties (thuộc tính): Lưu trữ trạng thái 
    - Methods (hành vi): Các hàm xử lý logic 
## Extends (Kế thừa)
- Định nghĩa: Cho phép class con sở hữu toàn bộ "tài sản" của class cha mà không cần viết lại 
- Hàm super(): Dùng để gọi hàm tạo (constructor) của class cha, bắt buộc phải gọi nếu class con có hàm tạo riêng 
## POM (Page Object Model)
1. POM là gì?
    Là design pattern trong kiểm thử tự động, nơi mỗi trang web được đại diện bởi 1 class riêng biệt 

2. Tại sao cần sử dụng POM?
    - Tái sử dụng: Một locator chỉ cần định nghĩa một lần, dùng ở nhiều testcase
    - Dễ bảo trì: giao diện web thay đổi? chỉ cần sửa 1 chỗ duy nhất trong Page Class thay bì sửa nhiều file test 
    - Code sạch: Tách biệt rõ ràng giữa "cái gì" và "làm thế nào"

3. Tiêu chuẩn của POM
    - Tính độc lập: Các Page không nên chứa các câu lệnh khẳng định (expect/assert). Việc assert thuộc về file .spect.ts
    - Đặt tên phương thức: Phải bắt đầu bằng động từ 
    - Selector bền vững: ưu tiên dùng getByRole, getByText, getByPlaceholder thay vì dùng Xpath or CSS Selector 

4. Viết POM như thế nào?
    - Khai báo Class: export class LoginPage {...}
    - Khai báo Properties (Locator): Dùng readonly và kiểu dữ liệu Locator từ Playwright
    - Hàm tạo (Constructor): Nhập tham số page: Page và khởi tạo các locator 
    - Hàm hành động (Method): Viết các hàm async để thực hiện thao tác người dùng

5. Multiple POM & Extends
    - Mô hình: BasePage (chứa các thành phần chung như Header, Footer, Menu) -> LoginPage, ProductPage kế thừa từ BasePage
    - Lợi ích: Tránh lặp lại code cho những thành phần xuất hiện ở mọi trang