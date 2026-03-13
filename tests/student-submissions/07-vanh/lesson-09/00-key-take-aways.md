# Lesson 09: Playwright Locator vs. CSS vs. XPath
## I. Playwright Built-in Locator (hay xài)
1. Các lệnh phổ biến: 
    - page.getByRole(): Tìm theo vai trò (button, checkbox, title)
    - page.getByText(): Tìm theo nội dung text hiển thị trên màn hình  
    - page.getByLabel(): Tìm ô nhập dữ liệu vào label đi kèm
2. Ưu điểm 
    - Độ bền cao: test ko "gãy" khi code HTML thay đổi nhưng giao diện người dùng vẫn giữ nguyên
    - Dễ đọc: Code giống như ngôn ngữ tự nhiên, giúp mn dễ dàng hiểu/ check step

## II. CSS Selector (ko hay xài)
Là các chọn phổ biến dựa trên các thuộc tính kỹ thuật của phần tử Web
    - Cú pháp: #id
    - Ưu điểm: Tốc độ thực thi nhanh vì được trình duyệt hỗ trợ trực tiếp 
    - Nhược điểm: Khó tìm ngược lên phần tử cha (Parent) và dễ bị lỗi nếu dev đổi ID/ Class trong code HTML

## III. XPath Selector (lựa chọn cuối cùng)
Sử dụng đường dẫn cây thư mục (DOM) để tìm phần tử 
    - Cú pháp: //div[@id='user'],...
    - Ưu điểm: Rất mạnh mẽ, có thể tìm dựa trên các mối quan hệ phức tạp
    - Nhược điểm: Dễ "gãy", chỉ cần thay đổi nhỏ trong cấu trúc bọc (như thêm 1 thẻ <div>) là Xpath có thể sai ngay lập tức 
## IV. Bảng so sánh tổng hợp 
    | Đặc điểm | Playwright Locators (Built-in) | CSS Selector | XPath Selector |
    | :--- | :--- | :--- | :--- |
    | **Độ ưu tiên** | **Ưu tiên số 1** | Ưu tiên số 2 | Lựa chọn cuối cùng |
    | **Độ bền (Resilient)** | Rất cao (ít gãy khi UI đổi code) | Trung bình | Thấp (dễ gãy khi DOM đổi) |
    | **Tốc độ thực thi** | Nhanh | Rất nhanh (Native) | Chậm nhất |
    | **Dễ đọc/Bảo trì** | Rất dễ (Giống ngôn ngữ tự nhiên) | Dễ | Khó (Cú pháp phức tạp) |
    | **Khả năng tìm ngược** | Có (Dùng `..`) | Không (Mặc định) | Rất mạnh (`/..`) |

## Git commands
- Để merge nhánh, dùng lệnh git merge <ten_nhanh_can_merge>
- Để rebase nhánh, dùng lệnh: git rebase <ten_nhanh_can_rebase>
- Để squash 3 commit gần nhất, dùng lệnh: git rebase -i HEAD~3

## Bài học rút ra 
- Dùng SSH : Dùng HTTP lỗi 403 và Token (thực tế sẽ luôn dùng SSH)
- Dùng lệnh git log --oneline --graph để kiểm soát mình đang ở đâu
- :wq thoát ra khi gặp màn hình đen lúc merge 
- Dùng Merge khi muốn giữ lịch sử đầy đủ 
- Dùng Rebase khi làm việc cá nhân or muốn làm sạch commit rác 