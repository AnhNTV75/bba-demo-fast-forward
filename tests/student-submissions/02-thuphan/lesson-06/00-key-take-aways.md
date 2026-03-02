# Lesson 6
## GIT

### Remote (hay remote repository) 
- là danh sách các repository được lưu trữ ở máy chủ từ xa (remote server), cho phép bạn cộng tác với người khác.
- Mỗi remote được định danh bằng một tên ngắn gọn và liên kết đến một URL
- Ví dụ: 
`git remote add origin git@github.com:bba/k18-practice.git`
    - Tên ngắn gọn: origin
    - URL: git@github.com:bba/k18-practice.git

### Git Clone: 
- Lấy dự án có sẵn (remote) về máy tính (local)
- Câu lệnh: 
`git clone <ssh_key>`
- có thể clone bằng **HTTPS key**, nhưng mỗi lần push/pull phải nhập lại mật khẩu -> bất tiện
- Câu lệnh khi muốn clone về với tên thư mục khác:
`git clone <url> <new-name>`

### Git branch
- Tạo branch: `git branch <branch_new>`
- Move sang branch có sẵn: `git checkout <branch_name>`
- Tạo branch mới và move sang branch đó: `git checkout -b <branch_name>`

### Git push
- Đưa code từ vùng repossitory lên server
- Câu lệnh: 
`git push <remote_name> <branch_name>`
- Example: 
`git push origin main`

### Git pull
- Lấy dữ liệu về
- Clone: lấy cả repo về
- Pull: chỉ lấy dữ liệu nhánh đó về máy
- `git pull <remote_name> <branch_name>`
- Example: `git pull origin main`
- có  thể pull từ 1 nhánh khác hiện tại về -> xảy ra case merge (học sau)

### Git stash
- là action lưu trữ các thay đổi hiện tại **(vùng staging)** vào vùng nhớ tạm -> chuyển nhánh khác dễ dàng
- Action stash: `git stash save`
- Lấy lại code đã stash: `git stash pop`

### Git merge request, reviewer
- Merge request (MR - used in GitLab) = Pull request (PR - used in GitHub) = gộp code từ 1 nhánh sang nhánh còn lại
- Một lần review: một lần học từ người khác
- Đẩy code lên sớm thì sẽ được review kĩ


### Git: convention
- Giúp dễ đoán được ý đồ của PR/commit
- Gọn gàng, đồng bộ
- Đặt tên branch:
    - feat/checkout
    - fix/fill-info
    - feat/lesson-6-long
- `<type>/<short-description>`
    - Type: 
        - feat: tính năng mới
        - fix: sửa lỗi
        - conf: thay đổi cấu hình (config)
        - chore: các thay đổi “lặt vặt”: Xóa file không dùng, đổi tên file,...
    - Short-description: Mục đích của branch được tạo ra

## Javascript: util function
- Util: tiện ích
- Util function: các hàm tiện ích có sẵn
- Giúp xử lý code nhanh gọn hơn
- Util: String util and Array util

### String util
#### String Methods: 
- startsWith(str): kiểm tra chuỗi bắt đầu bằng str -> return true/false
- endsWith(str): kiểm tra kết thúc bằng str -> return true/false
- includes(str): kiểm tra chuỗi có chứa str ko -> return true/false
- slice(start, end?): cắt chuỗi từ start đến trước end (ko bao gồm end)
- toUpperCase(): chuyển str thành chữ in hoa
- toLowerCase(): chuyển str thành chữ thường
- charAt(index): lấy ký tự tạo vị trí index
- split(separator): tách chuỗi thành mảng, dựa vào ký tự phân tach (separator)
- join(separator): (Dùng cho array) Nối các phần tử thành chuỗi, ngăn cách bởi separator
- replace(old, new): Thay thế lần xuất hiện đầu tiên của old bằng new
- repeat(n): lặp chuỗi n lần
#### String utils function
- trim(): loại bỏ khoảng trắng đầu và cuối chuỗi
- toLowerCase() và toUpperCase(): Chuẩn hóa chữ thường / chữ hoa.
- includes(): Kiểm tra chuỗi có chứa substring không.
- replace(): thay thế ký tự trong string bằng 1 ký tự khác
- split(): return 1 string array chứa các phần tử của mảng được tách ra bởi ký tự input
- substring(start, end?): Cắt chuỗi từ start đến end (không hỗ trợ index âm).
- indexOf(str): Trả về vị trí xuất hiện đầu tiên của str, nếu không có → -1.

### Array util
#### Array Methods: 
- toString(): Chuyển mảng thành chuỗi (ngăn cách bởi dấu phẩy).
- join(separator): Nối các phần tử thành chuỗi, phân cách bởi separator.
- concat(arr): Gộp mảng hiện tại với mảng khác → trả về mảng mới.
- splice(start, deleteCount, item?): Thêm / xóa / thay thế phần tử tại vị trí xác định (thay đổi mảng gốc).
- slice(start, end?): Cắt mảng → trả về mảng mới (không làm thay đổi mảng gốc).
- indexOf(value): return vị trí đầu tiên của ký tự value, không có → -1
- lastIndexOf(value): Trả về vị trí xuất hiện cuối cùng của value.
- flat(depth?): Làm phẳng mảng nhiều cấp thành mảng 1 cấp.
- forEach(callback): Duyệt từng phần tử (không trả về mảng mới).
- map(callback): Tạo mảng mới bằng cách biến đổi từng phần tử.
- filter(callback): Trả về mảng mới chứa các phần tử thỏa điều kiện.
- reduce(callback, initialValue): Gộp các phần tử thành 1 giá trị duy nhất (tính tổng, đếm, gom object…).
- some(callback): Trả về true nếu ít nhất 1 phần tử thỏa điều kiện.
- every(callback): Trả về true nếu tất cả phần tử thỏa điều kiện.
- find(callback): Trả về phần tử đầu tiên thỏa điều kiện.
- findIndex(callback): Trả về index của phần tử đầu tiên thỏa điều kiện.
- sort(): Sắp xếp mảng (mặc định theo Unicode, nên số cần truyền callback).

#### Array utils function
- every: nếu tất cả các phần tử trong mảng đều thỏa yêu cầu -> return true
- filter: return mảng các elements thỏa điều kiện
- find: return element đầu tiên thỏa điều kiện
- join: return chuỗi gồm nhiều elements phân cách bởi 1 ký tự input
- map: return mảng đã được biến đổi theo yêu cầu
- push: thêm element vào cuối mảng
- pop: remove element cuối của mảng
- shift: remove element đầu tiên của mảng
- unshift: thêm element vào đầu mảng
- reduce: cộng dồn giá trị của các elements trong mảng. Có thể khai báo giá trị khởi tạo
- some: return true nếu có 1 phần tử thỏa đk
- sort: sắp xếp phần tử trong mảng, default tăng dần. Có thể custom để giảm dần
- reverse: reverse mảng (ko sắp xếp)

### Class
- là blueprint (bản thiết kế) để tạo ra các object có cùng đặc điểm và hành vi
- giúp:
    - code ngắn gọn, ko lặp lại
    - dễ bảo trì và mở rộng
    - tổ chức code rõ ràng hơn
- Thành phần chính: 
    - Constructor: khởi tạo object
    - Thuộc tính: lưu trữ dữ liệu (this.property)
    - Phương thức: định nghĩa hành vi (functions)

### To run ts file: 
+ npm install -D ts-node typescript
+ npx tsc --init
+ Run: npx ts-node <fileName/path>
or npx tsx <fileName/path>

## Typescript
- TypeScript (TS) là Javascript cải tiến, thêm kiểu dữ liệu để code rõ ràng hơn
- Giúp phát hiện lỗi ngay khi viết code (ví dụ: gán sai kiểu dữ liệu)
- TS được biện dịch thành JS để chạy
- Ví dụ: 
``` typescript
    let age: number = 25; // Phải là số
    let name: string = "John"; // Phải là chuỗi
    let teams: string[] = ["Team A", "Team B"]; // Mảng chuỗi
    // age = "30"; // Lỗi: TS báo không thể gán chuỗi cho số
```

- Interface trong TypeScript
    - Interface định nghĩa cấu trúc cho đối tượng 
    - Đảm bảo đối tượng có đúng các thuộc tính và kiểu dữ liệu
    - Ví dụ: 
    ``` typescript
        interface Player {
            name: string;
            position: string;
            jerseyNumber: number;
        }
        let player: Player = { name: "John", position: "Forward",
        jerseyNumber: 10 };
    ```
- Class: trong TS giống JS nhưng có thêm **khai báo kiểu dữ liệu** cho thuộc tính và phương thức
    - Ví dụ:
    ``` typescript 
    class Team {
        name: string;
        players: Player[];

        constructor(name: string) {
            this.name = name;
            this.players = [];
        }

        addPlayer(player: Player): void {
            this.players.push(player);
            }
        }
    ```
- Run TS: 
    - `npx ts-node <path_file>`
    - `npx tsx <path_file>`