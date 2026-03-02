interface OrderItem {
    name: string;
    price: number;
    amount: number;
    discount: number;
};

class Order {
    orderID: number;
    customerName: string;
    items: OrderItem[];
    totalAmount: number;

    constructor(orderID: number, customerName: string, items: OrderItem[], totalAmount: number = 0) {
        this.orderID = orderID;
        this.customerName = customerName;
        this.items = items;
        this.totalAmount = 0; // initial amount = 0

        this.calculateAmount();
    }

    calculateAmount() {
        //Total Amount
        this.totalAmount = this.items.reduce((totalAmount, item) => {
            return totalAmount + item.amount
        }, 0)
    }

    addItems(newItem: OrderItem) {
        // add new item
        this.items.push(newItem);

        //re-calculate Amount
        this.calculateAmount();
    }

    // calculateTotal() {
    //     // total Price
    //     const totalPrice = this.items.reduce((sum, item) => { // cộng dồn vào biến sum, item là duyệt từng giá trị trong mảng items
    //         const unitPrice = item.amount * item.price - item.discount;
    //         return sum + unitPrice;
    //     }, 0); // giá trị khởi đầu của sum = 0
    //     console.log(`Total price of the order: ${totalPrice}`);
    // }
    calculateTotal(): number {
        // total Price
        const totalPrice = this.items.reduce((sum, item) => { // cộng dồn vào biến sum, item là duyệt từng giá trị trong mảng items
            const unitPrice = item.amount * item.price - item.discount;
            return sum + unitPrice;
        }, 0); // giá trị khởi đầu của sum = 0
        return totalPrice;
    }
}

const orderItems = [
    { name: 'Mango', price: 100, amount: 1, discount: 0 },
    { name: 'Longan', price: 100, amount: 2, discount: 0 },
    { name: 'Kebab', price: 100, amount: 1, discount: 50 },
]
const newItem = {
    name: 'Rambutan',
    price: 100,
    amount: 2,
    discount: 10
}

const order = new Order(1, 'Alibaba', orderItems); // not input amount -> initial amount = 0
console.log(order);

order.calculateTotal();

console.log("_________________________________");

order.addItems(newItem);
console.log(order);

order.calculateTotal();