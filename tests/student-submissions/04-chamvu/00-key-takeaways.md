# Git

1. Remote

- Repository lưu trên server để cộng tác.
- Mỗi remote có: tên ngắn (origin) + url
  git remote add <name> <url>

2. Clone

- lấy code từ repo về máy
  git clone <repo>

3. Push

- Đẩy code từ local lên remote
  example: git push <remote> <branch>

4. Pull

- lấy code từ remote về local
  git pull <remote> <branch>

5. Stash

- Lưu tạm thay đổi chưa commit, giúp chuyển branch dễ dàng
  git stash save
  git stash pop

6. Convention

- Giúp Code gọn gàng, dễ hiểu mục đích PR/commit
  <type>/<short-description>

feat (tính năng)

fix (sửa lỗi)

conf (config)

chore (việc lặt vặt)

# JAVASCRIPT – CLASS

1. Cấu trúc cơ bản

class TenClass {
constructor() {}
}

2. Constructor

Hàm khởi tạo.

Chạy khi tạo object bằng new.

Dùng để gán thuộc tính.

3. Thuộc tính (Properties)

Lưu dữ liệu.

Dùng this.property.

4. Phương thức (Methods)

Hàm bên trong class.

Định nghĩa hành vi của object.

Ví dụ trong automation:

execute()

pass()

fail()

getInfo()
