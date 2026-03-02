# Lesson 7: Selector advanced
## Cú pháp XPath  
1. Ancestor (Tổ tiên): Tìm ngược lên trên 
    cú pháp: //select[@id='testType']/ancestor::div
2. Descendant (Hậu duệ): Tìm sâu xuống dưới các cấp con cháu
    cú pháp: //form/descendant::input
3. Following-sibling (Anh em phía sau): Tìm các phần tử cùng cấp nằm dưới
    cú pháp: //label/following-sibling::select
4. Preceding-sibling (Anh em phía trước): Tìm các phần tử cùng cấp nằm trên
    cú pháp: //select/preceding-sibling::label
5. Parent (Cha): Tìm trực tiếp lên 1 cấp phía trên 
    cú pháp: //select[@id='testType']/parent::div
6. Child (Con): Tìm các phần tử con trực tiếp bên dưới 
    cú pháp: //div[@class='form-group']/child::select
7. Following (Theo sau): Tìm tất cả các node nằm sau node hiện tại trong toàn bộ tài liệu 
    cú pháp: //label/following::input
8. Preceding (Phía trước): Tìm tất cả các node nằm trước node hiện tại 
    cú pháp: //select/preceding::div

## Filter
1. Filter theo thuộc tính: [@attribute='value']
2. Filter theo text: [text()='Nội dung'] or [contains(text(), 'Nội dung')]
3. Filter theo phần tử thứ n: Sử dụng chỉ số trong ngoặc vuông -> (//div[@class='form-group'])[1]
