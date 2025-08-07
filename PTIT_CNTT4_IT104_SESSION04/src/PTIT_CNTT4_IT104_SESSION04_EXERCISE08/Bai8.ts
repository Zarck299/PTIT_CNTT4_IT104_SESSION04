type Products = {
    readonly id: string,
    name: string,
    price: number,
};
type OrderItem = {
    product: Products,
    quantity: number
};
type Order = {
    orderId: string,
    customerName: string,
    item: OrderItem[],
    node?:string
}
function calculateOrderTotal(order: Order): number {
    return order.item.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}
function printOrder(order:Order): void {
    console.log(`Don hang #${order.orderId}`);
    console.log(`Khach hang ${order.customerName}`);
    console.log(`San pham: `);

    order.item.forEach(item =>{
        const totalPrice = item.product.price * item.quantity;
        console.log(`- ${item.product.price} * ${item.quantity} ->${totalPrice.toLocaleString()} VND`);
    });
    const total = calculateOrderTotal(order);
    console.log(`Tong gia tien: ${total.toLocaleString()} VND`);
    if(order.node){
        console.log(`${order.node}`);
    }
}
const product1: Products = {
    id: "P001",
    name: "Laptop Asus",
    price: 15000000,
}
const product2: Products = {
    id: "P002",
    name: "Quan Jean",
    price: 150000,
}
const product3: Products = {
    id: "P003",
    name: "Tu lanh",
    price: 8000000,
}
const order1:Order ={
    orderId: "012345",
    customerName: "Nguyen Van A",
    item: [
        {product:product1, quantity:1},
        {product:product2, quantity:2},
        {product:product3, quantity:1},
    ],
    node: "Giao hang trong 3 ngay",
}
printOrder(order1);