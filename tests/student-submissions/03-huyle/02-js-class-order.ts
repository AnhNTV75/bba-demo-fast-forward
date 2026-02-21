class Products {
    name: string;
    price: number;
    amount: number;
    discount: number;
    constructor(name: string, price: number, amount: number, discount: number) {
        this.name = name;
        this.price = price;
        this.amount = amount;
        this.discount = discount;
    }
    //// Giá tiền của sản phẩm 
    priceOfProduct() {
        const pri = this.price * this.amount * (1 - this.discount / 100);

        return pri;
    }
}
class Order {
    orderId: string;
    customerName: string;
    items: Products[];
    totalAmount: number = 0;
    constructor(orderId: string, customerName: string) {
        this.orderId = orderId;
        this.customerName = customerName;
        this.items = [];
    }
    /// Thêm sản phẩm vào đơn hàng:
    addItem(p: Products): void {
        this.items.push(p);
    }
    /// tổng số tiền của đơn hàng
    calculateTotal() {
        this.totalAmount = this.items.reduce((sum, i) => {

            return sum + i.priceOfProduct();

        }, 0);
        return this.totalAmount;
    }
    ///Hiển thị chi tiết đơn hàng.
    displayAll() {
        console.log("Thông tin đơn hàng \n");
        console.log(`Mã Đơn Hàng: ${this.orderId}\n`);
        console.log(`Tên Khách Hàng: ${this.customerName}\n`);
        this.items.forEach(i => {
            console.log(`Tên sản phẩm: ${i.name}\n`);
            console.log(`Giá sản phẩm thực tế: ${i.priceOfProduct()}\n`);

        })

        console.log(`Tổng tiền của đơn hàng này là: ${this.totalAmount} `);

    }

}

const pro1 = new Products("CocaCola", 15000, 50, 20);
const pro2 = new Products("Pesi", 12000, 30, 10);

const order1 = new Order("ST01", "Le Dang Huy");
order1.addItem(pro1);
order1.addItem(pro2);

order1.calculateTotal();
order1.displayAll();

