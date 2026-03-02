class Customer {
    constructor(public readonly id: number, public name: string, public email: string, public phone: string) { };

    displayInfo() {
        console.log(`========== Customer Info ===============
- ID: ${this.id}
- Name: ${this.name}
- Email: ${this.email}
- Phone: ${this.phone}`)
    };

    updateEmail(newEmail: string) {
        this.email = newEmail;
        console.log(`Email is updated, new email is ${this.email}`);
    }
}

const customer = new Customer(123, 'Alibaba', 'ali@gmail.com', '0909090909');
customer.displayInfo();
customer.updateEmail('newAli@gmail.com');
customer.displayInfo();
