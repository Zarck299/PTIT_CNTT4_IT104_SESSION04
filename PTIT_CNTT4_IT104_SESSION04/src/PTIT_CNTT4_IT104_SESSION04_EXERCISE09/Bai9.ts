type San_pham = {
  readonly id: string;
  name: string;
  price: number;
};

type Do_dat = {
  product: San_pham;
  quantity: number;
  note?: string;
};

type Dat_hang = {
  orderId: string;
  customerName: string;
  items: Do_dat[];
  deliveryAddress: string;
  isPaid: boolean;
};

type Invoice = {
  invoiceId: string;
  orders: Dat_hang[];
  createdAt: Date;
};
function calculateInvoiceOrder(invoice: Invoice): number {
  return invoice.orders.reduce((total, order) => {
    const orderTotal = order.items.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);
    return total + orderTotal;
  }, 0);
}
function getUnpaidOrders(invoice: Invoice): Dat_hang[] {
  return invoice.orders.filter(order => !order.isPaid);
}
function printInvoice(invoice: Invoice): void {
    console.log(`HOA DON: #${invoice.invoiceId} - Ngay tao: ${invoice.createdAt.toISOString().split('T')[0]}`);
    console.log('-------------------------------');

    invoice.orders.forEach(order => {
        console.log(`\nDON HANG: #${order.orderId} - ${order.customerName}`);

        order.items.forEach(item => {
            const itemTotal = item.product.price * item.quantity;
            const note = item.note ? ` (note: ${item.note})` : '';
            console.log(`- ${item.product.name} × ${item.quantity} → ${itemTotal.toLocaleString()} VND${note}`);
        });

        const orderTotal = order.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
        console.log(`\nTong don: ${orderTotal.toLocaleString()} VND`);
        console.log(`\nTrang thai: ${order.isPaid ? 'DA THANH TOAN' : 'CHUA THANH TOAN'}`);
    });

    const totalInvoice = calculateInvoiceOrder(invoice);
    console.log(`\n>> Tong con hoa don: ${totalInvoice.toLocaleString()} VND`);
}
const product01: San_pham = {
    id: "P001",
    name: "Laptop Asus",
    price: 15000000,
}
const product02: San_pham = {
    id: "P002",
    name: "Quan Jean",
    price: 150000,
}
const product03: San_pham = {
    id: "P003",
    name: "Tu lanh",
    price: 8000000,
}
const invoice: Invoice={
    invoiceId: "INV001",
    createdAt: new Date('7/8/2025'),
    orders: [
        {
            orderId: 'ORD001',
            customerName: 'Nguyen Van A',
            deliveryAddress: 'Ha Noi',
            isPaid: true,
            items: [
                {product: product01, quantity:1},
                {product: product02, quantity:2},
            ]
        },
        {
            orderId: 'ORD002',
            customerName: 'Tran Thi B',
            deliveryAddress: 'Ho Chi Minh',
            isPaid: false,
            items: [
                {product: product03, quantity:1, note: "Size M"},
            ]
        }
    ]
};
printInvoice(invoice);