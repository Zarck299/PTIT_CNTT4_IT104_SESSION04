type Product = {
    id:string,
    name: string,
    price:number,
    category: {
        catId: string,
        catName: string,
    };
    discount?:number;
}
const listProduct: Product[] = [
    {
    id: "P001",
    name: "Laptop Asus",
    price: 15000000,
    category: {
      catId: "C01",
      catName: "Điện tử"
    },
    discount: 10
    },
    {
    id: "2",
    name: "Laptop Victus",
    price: 18000000,
    category: {
      catId: "C22",
      catName: "Điện tử"
    },
    discount: 22.5
    },
    {
    id: "P033",
    name: "Tai nghe Gaming",
    price: 150000,
    category: {
      catId: "C14",
      catName: "Điện tử"
    },
    discount: 5
    },
]
function getFinalPrice(product: Product): number {
    if(product.discount){
        return product.price - (product.price * product.discount)/100;
    }
    return product.price;
}
function printProductInfo(product: Product): void {
    const finalPrice = getFinalPrice(product);
    console.log(`San pham: ${product.name}`);
    console.log(`Gia goc: ${product.price.toLocaleString()} VND`);
    if (product.discount) {
        console.log(`Giam gia: ${product.discount}%`);
        console.log(`Gia sau khi giam: ${finalPrice.toLocaleString()}VND`);
    } else{
        console.log(`Khong co giam gia`);
    }
    console.log(`Danh muc san pham ${product.category.catName}`);
    console.log(`------------`);
}
listProduct.forEach(printProductInfo);