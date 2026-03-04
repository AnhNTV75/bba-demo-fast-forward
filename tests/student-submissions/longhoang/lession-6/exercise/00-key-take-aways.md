# Lesson 06: Git, Advanced Javascript
## Git
### Remote (remote repository):
Là danh sách các repository được lưu trữ từ máy chủ từ xa, cho phép bạn cộng tác với người khác.
1. `git remote add <tên remote> <url> `: kết nối repo local (trên máy tính) với remote repo (online)
2. `git remote remove <tên remote>`: xóa remote.
3. `git remote -v`: list out danh sách remote.
4. `git clone <link remote>`: clone một remote có sẵn về máy tính (local)
- clone ssh key link: dùng đối với repo có quyền write access, cho phép push code lên
- clone http link: dùng đối với repo không có quyền write access, chỉ cho phép clone code về xem.
5. `git clone <link remote> <rename folder>`: clone repo đồng thời đổi tên thư mục được clone về.
6. `git push origin main`: push code ở vùng repository của một nhánh (ở đây là main) lên remote (origin).
7. `git pull origin main`: pull code ở 1 nhánh (main) của remote xuống local và merge vào code hiện tại
8. `git fetch origin main`: tải toàn bộ commit mới của nhánh về local, nhưng không merge code (code trong thư mục trong local không thay đổi).
9. `git stash save`: lưu trữ các hành động hiện tại (ở vùng staging) vào một vùng nhớ tạm để chuyển qua làm 1 task khác
10. `git stash pop`: để lấy công việc dang dở đã lưu ra lại.
Thêm một vài lệnh Terminal:
- `mkdir <tên folder>`: tạo một thư mục mới có tên là test
- `cd test`: đứng vào trong thư mục test để ra lệnh.

### Git convention:
1. Đặt tên branch:
- feat/checkout => tính năng mới có tên là checkout
- fix/fill info => sửa lỗi fill info

## Javascript advance

### Class:
1. Định nghĩa:
Là một bản thiết kế để tạo ra các object có cùng đặc điểm và hành vi. 

Lợi ích: code ngắn gọn, không bị lặp => dễ bảo trì và mở rộng, tổ chức code rõ ràng hơn

```
class TenClass {
    // nội dung class
}
```
2. Cấu trúc:
VD: 
```
class Student {
    constructor(name, grade) {
        this.name = name;
        this.grade = grade;
    }
}
```
// Tạo object mới - constructor tự chạy
```
let student1 = new Student("Hung", 8.5);
console.log(student1.name); // Hung
console.log(student1.grade); // 8.5
```

## Typescript

1. Run typescript
```
npx ts-node <path file>
npx tsx <path file>
```
