class Customer {
    id: string;
    name: string;
    email: string;
    phone: string;


    constructor(ID: string, NAME: string, EMAIL: string, PHONE: string) {
        this.id = ID;
        this.name = NAME;
        this.email = EMAIL;
        this.phone = PHONE;

    }

    /// Hiển thị thông tin khách hàng:
    displayInfo() {
        console.log("Thông Tin Khách Hàng\n");
        console.log(`Mã Khách Hàng: ${this.id}\n`);
        console.log(`Tên Khách Hàng: ${this.name}\n`);
        console.log(`Email khách hàng: ${this.email}\n`);
        console.log(`Số điện thoại: ${this.phone}\n`);

    }

    // Cập nhật email mới khách hàng:
    updateEmail(newEmail:string) {
        this.email=newEmail;
        console.log(`Email mới của khách là ${newEmail}`);
    }

}
const c1=new Customer("SV01","Lê Đăng Huy","ledanghuy91@gmail.com","0936300491");

c1.displayInfo();

c1.updateEmail("hweeld@gmail.com");

