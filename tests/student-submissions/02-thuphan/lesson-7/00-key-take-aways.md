# Lesson 7
## DOM relation
- **self**: node hiện tại
- **parent**: cha - node phía trên trực tiếp của node hiện tại
- **child**: con - node phía dưới trực tiếp của node hiện tại
- **ancestor**: tổ tiên - gồm node cha, cha của node cha (node ông), node c, ...
- **descendant**: hậu duệ - là các node con, cháu, chắt, ...
- **sibling**: anh em - là những phần tử cùng cấp và cùng cha
- **following**: theo sau - gồm các node phía bên tay phải của node hiện tại
![following](following.png)
- **preceding**: phía trước - Gồm các node ở phía bên tay trái của node hiện tại, trừ các node ancestor
![preceding](preceding.png)
- **following-sibling**: anh em phía sau
![following-sibling](following-sibling.png)
- **preceding-sibling**: anh em phía trước
![preceding-sibling](preceding-sibling.png)

## XPath
- XPath **axes methods** (phương thức trục Xpath) là các phương pháp để điều hướng và chọn các node trong cây DOM XML/HTML dựa trên mối quan hệ giữa các node với nhau.
- Công dụng: 
    - tìm elements dựa trên vị trí tương đối (parent, child, sibling, ancestor, etc.)
    - Linh hoạt hơn việc chỉ dùng đường dẫn tuyệt đối hoặc tương đối

### XPath axes
#### **wildcard**: * -> nghĩa là khớp tất cả
Ví dụ: 
    - `//div` -> khớp thẻ div
    - `//*` -> khớp tất cả các loại thẻ

#### **child** - Con trực tiếp
- Cú pháp: `child::node`
- Ví dụ: `//div/child::p`

#### **descendant**
- Cú pháp: `descendant::node`
- Ví dụ: `//div/descendant::span`

#### **parent**
- Cú pháp: `parent::node`
- Ví dụ: `//p/parent::div`

#### **ancestor**
- Cú pháp: `ancestor::node`
- Ví dụ: `//span/ancestor::div`

#### **following-sibling**
- Cú pháp: `following-sibling::node`
- Ví dụ: `//h2/following-sibling::p`

#### **preceding-sibling**
- Cú pháp: `preceding-sibling::node`
- Ví dụ: `//h3/preceding-sibling::h2`

#### **following**
- Cú pháp: `following::node`
- Ví dụ: `//h1/following::p`

#### **preceding**
- Cú pháp: `preceding::node`
- Ví dụ: `//footer/preceding::div`

#### **attribute**
- Cú pháp: `attribute::name` hoặc `@name`
- Ví dụ: `//div/attribute::class` hoặc `//div/@class`

#### **self**
- Cú pháp: `self::node`
- Ví dụ: `//p/self::p`

#### **descendant-or-self**
- Cú pháp: `descendant-or-self::node`
- Ví dụ: `//div/descendant-or-self::*`

#### **ancestor-or-self**
- Cú pháp: `ancestor-or-self::node`
- Ví dụ: `//span/ancestor-or-self::div`


#### **namespace**
- Cú pháp: `namespace::node`
- Ví dụ: `//element/namespace::*`

### XPath functions
![XpathFunction1](XpathFunction1.png)
![XpathFunction2](XpathFunction2.png)
### AND và OR operators
- **AND** - Tất cả điều kiện phải đúng
`//element[@condition1 and @condition2]`

- **OR** - Một trong các điều kiện đúng
`//element[@condition1 or @condition2]`

- Kết hợp AND và OR

### Lấy text bên trong element
- `text()` lấy text node trực tiếp của element.
`//element[text()='exact text']`