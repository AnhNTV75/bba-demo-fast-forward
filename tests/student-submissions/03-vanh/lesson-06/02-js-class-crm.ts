// tạo class lưu trữ thông tin kh và các phương thức để thao tác dữ liệu 
// tạo class Customer theo y/c
class Customer{
    id: number;
    name: string;
    email: string;
    phone: string;

    constructor(id: number, name: string, email: string, phone: string){
        this.id = id; 
        this.name = name;
        this.email = email;
        this.phone = phone;
    }

// Trả về chuỗi thông tin 
    getCustomerSummary(): string{
        return `ID: ${this.id} | Ten: ${this.name} | Email: ${this.email} | Phone: ${this.phone}`
    }

// phuong thuc updateEmail
    updateEmail(newEmail: string): string{
        this.email = newEmail;
        return this.email;
    }
} 

// run
    const customer1 = new Customer(1, "Vanh", "vanh@gmail.com", "0987654321");
    console.log("---Thong tin ban dau----");
    console.log(customer1.getCustomerSummary());
    
    const updatedEmail = customer1.updateEmail("vanh.new@gmail.com");
    console.log(`Cap nhat email moi: ${updatedEmail}`);

// run code = lệnh -> npx tsx /Users/dls/Desktop/Autotest_Playwright/k21-class/tests/student-submissions/03-vanh/lesson-06/02-js-class-crm.ts
