 abstract class Product {
  private _soLuong: number = 0;
  private _donGia: number = 0;
  constructor(
    public readonly id: number, 
    public maSP: string,
    public tenSP: string,
    soLuong: number,
    donGia: number,
    public img: string
  ) {
    this.soLuong = soLuong;
    this.donGia = donGia;
  }
  public get soLuong(): number {
    return this._soLuong;
  }
  public set soLuong(value: number) {
    if (value < 0) {
      throw new Error(`Lỗi [${this.tenSP}]: Số lượng (${value}) không được nhỏ hơn 0.`);
    }
    this._soLuong = value;
  }
  public get donGia(): number {
    return this._donGia;
  }
  public set donGia(value: number) {
    if (value < 0) {
      throw new Error(`Lỗi [${this.tenSP}]: Đơn giá (${value}) không được nhỏ hơn 0.`);
    }
    this._donGia = value;
  }

  public tinhThanhTien(): number {
    return this._soLuong * this._donGia;
  }
  public abstract display(): void;
}
class Phone extends Product {
  constructor(
    id: number,
    maSP: string,
    tenSP: string,
    soLuong: number,
    donGia: number,
    img: string,
    public os:string
  ) {
    super(id, maSP, tenSP, soLuong, donGia, img);
  }
  display(){
    console.log(`-------------thông tin của iphone------------\n`);
    console.table({id:this.id,
        ma:this.maSP,ten:this.tenSP,soluong:this.soLuong,gia:this.donGia,img:this.img
    }  
    );
  }
  provide(){
    console.table({os:this.os});
  }
}
class laptop extends Product{
    constructor(
    id: number,
    maSP: string,
    tenSP: string,
    soLuong: number,
    donGia: number,
    img: string,
    public ram:number,
    public cpu:number
    ){
        super(id, maSP, tenSP, soLuong, donGia, img);
    }
 
        display(){
    console.log(`-------------thông tin của laptop------------\n`);
    console.table({id:this.id,
        ma:this.maSP,ten:this.tenSP,soluong:this.soLuong,gia:this.donGia,img:this.img
    }  )
}
    
     provide(){
        console.log("sản phẩm cung cấp:");
    console.table({cpu:this.cpu,ram:this.ram});
  } 
}
class assesory extends Product{
    constructor(
    id: number,
    maSP: string,
    tenSP: string,
    soLuong: number,
    donGia: number,
    img: string,
    public brand:string
    ){
    super(id, maSP, tenSP, soLuong, donGia, img);
    }
     display(){
    console.log(`-------------thông tin của assecsory------------\n`);
    console.table({id:this.id,
        ma:this.maSP,ten:this.tenSP,soLuong:this.soLuong,gia:this.donGia,img:this.img
    }  )
}
    provide(){
    console.log(`cung cấp: ${this.brand}`);
  }
}
class Supplier {
  constructor(public id: number, public supplier_name: string) {}
  supplyProduct(item: Product): void {
    console.log(
      `Nhà cung cấp:\n ${this.supplier_name} (ID: ${this.id})\n đang cung cấp sản phẩm: ${item.tenSP} - Giá: ${item.donGia}`
    );
  }
}
const repository: Product[] = [];
const iphone = new Phone(1, "SP01", "iPhone 16", 10, 23000, "iphone16.png","window");
iphone.display();
repository.push(iphone); 
//bai7
const supplier1 = new Supplier(1, "dell vietnam");
const supplier2=new Supplier(2,"dell apple");
supplier1.supplyProduct(iphone);
iphone.provide();
console.log("tính tổng tiền:",iphone.tinhThanhTien()*0.15);
const lap=new laptop(2,"SP02","ipad",5,15000,"ipad.png",18,200);
lap.display();
console.log("-----------cung cấp laptop------------");
repository.push(lap);
supplier2.supplyProduct(lap);
lap.provide();
console.log("tổng:",lap.tinhThanhTien()*0.01);
const asse=new assesory(3,"SP03","wireless",6,100,"wireless.png","black");
asse.display();
console.log("-----------cung các phụ kiện----------");
repository.push(asse);
supplier1.supplyProduct(asse);
asse.provide();
console.log("tông",asse.tinhThanhTien()*0.05);

//hoàn thành bài 1 ,bài 3/bài 4 
/*----------------------*/
// aggregation:
class OrderItem {
  public quantity: number;

  constructor(public product: Product, quantity: number) {
    if (quantity <= 0) {
      throw new Error(`Số lượng đặt cho [${product.tenSP}] phải lớn hơn 0.`);
    }
    if (quantity > product.soLuong) {
      throw new Error(
        `Số lượng đặt (${quantity}) vượt quá tồn kho của [${product.tenSP}] (${product.soLuong}).`
      );
    }
    this.quantity = quantity;
  }
  public getAmount(): number {
    return this.product.donGia * this.quantity;
  }
  public printInfo(): void {
    console.log(
      `Sản phẩm: ${this.product.tenSP} | SL đặt: ${this.quantity} | Thành tiền: ${this.getAmount()}`
    );
  }
}
//bai 8
class Warehouse {
  constructor(
    public warehouse_name: string,
    public products: Product[] = []
  ) {}

  // Aggregation: nhận Product từ bên ngoài đưa vào kho
  addProduct(item: Product): void {
    this.products.push(item);
    console.log(`Đã thêm [${item.tenSP}] vào kho ${this.warehouse_name}`);
  }

  // Xóa sản phẩm theo maSP
  removeProduct(maSP: string): void {
    const index = this.products.findIndex((p) => p.maSP === maSP);
    if (index === -1) {
      console.log(`Không tìm thấy sản phẩm có mã ${maSP} trong kho ${this.warehouse_name}`);
      return;
    }
    const [removed] = this.products.splice(index, 1);
    console.log(`Đã xóa [${removed.tenSP}] khỏi kho ${this.warehouse_name}`);
  }

  // Xem danh sách sản phẩm hiện có trong kho
  listProducts(): void {
    console.log(`--- Kho: ${this.warehouse_name} ---`);
    console.table(
      this.products.map((p) => ({
        maSP: p.maSP,
        tenSP: p.tenSP,
        soLuong: p.soLuong,
        donGia: p.donGia,
        thanhTien: p.tinhThanhTien(),
      }))
    );
  }
}

class Order {
  // Composition: 
  private items: OrderItem[] = [];
  constructor(public readonly orderId: string) {}
  public addItem(product: Product, quantity: number): void {
    const item = new OrderItem(product, quantity);
    this.items.push(item);
    console.log(`[Đơn ${this.orderId}] Thêm ${quantity} x ${product.tenSP}`);
  }
  public getTotalAmount(): number {
    return this.items.reduce((total, item) => total + item.getAmount(), 0);
  }
  public displayitem(): void {
    console.log(`=== Chi tiết đơn hàng: ${this.orderId} ===`);
    if (this.items.length === 0) {
      console.log("Đơn hàng trống.");
      return;
    }
    this.items.forEach((item) => item.printInfo());
    console.log(`Tổng cộng: ${this.getTotalAmount()}`);
  }
  public cancelOrder(): void {
    this.items = [];
    console.log(`[Đơn ${this.orderId}] Đã hủy đơn, toàn bộ dòng sản phẩm của đơn đã bị xóa.`);
  }
}
// bai 9 :
const khoChinh = new Warehouse("kho đà nắng", repository);
const dell = new laptop(4, "SP04", "laptopdell", 2, 15000, "dell.png", 100,18);
const ip15=new Phone(5,"SP05","iphone15",1,25000,"ip15.png","IOS");
const sony=new assesory(6,"SP08","tai nghe sony",5,3000,"sony.png","mini");
const donHang01 = new Order("ORD-001");
donHang01.addItem(dell, 2);
donHang01.addItem(iphone, 1);
donHang01.displayitem();

donHang01.cancelOrder();
donHang01.displayitem();


khoChinh.addProduct(dell);
khoChinh.listProducts();

const item1 = new OrderItem(dell, 2);
item1.printInfo(); 

khoChinh.removeProduct("SP02");
khoChinh.listProducts();
// bài 10 : 
const products: Product[] = [
 iphone,
 lap,
 asse
];

for (const item of products) {
  item.display();
  const discount = item.tinhThanhTien();
  console.log(`-> Tiền giảm giá: ${discount} | Sau giảm: ${item.tinhThanhTien() - discount}`);
  console.log("--------------------------------------------------");
}