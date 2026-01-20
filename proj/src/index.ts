const age: number = 19;
const username: string = "Вячеслав";
const isStudent: boolean = true;

let score: number | null = null;
let nickname: string | undefined = undefined;

interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
  tags: string[];
  dimensions?: [number, number, number];
}

const laptop: Product = {
  id: 1,
  name: "MacBook Pro",
  price: 1899,
  tags: ["apple", "laptop", "pro"],
};

let mystery: any = 42;
mystery = "теперь строка";
mystery = true;

let input: unknown = "user input";
if (typeof input === "string") {
  console.log(input.toUpperCase());
}

function crash(msg: string): never {
  throw new Error(msg);
}

function printProduct(p: Product): void {
  console.log(`${p.name} — €${p.price}`);
}

function showValue(x: string | number | null) {
  if (x === null) return;

  if (typeof x === "string") {
    console.log("строка:", x.length);
  } else {
    console.log("число:", x.toFixed(2));
  }
}

function greet(value: string | null | undefined) {
  if (!value) return;
  console.log("Привет,", value);
}

type OrderStatus = "pending" | "shipped" | "delivered";

interface BaseOrder {
  id: number;
  amount: number;
  status: OrderStatus;
}

interface PendingOrder extends BaseOrder {
  status: "pending";
}

interface ShippedOrder extends BaseOrder {
  status: "shipped";
  trackingNumber: string;
}

interface DeliveredOrder extends BaseOrder {
  status: "delivered";
  deliveredAt: Date;
}

type Order = PendingOrder | ShippedOrder | DeliveredOrder;

function assertNever(value: never): never {
  throw new Error(`Необработанный случай: ${value}`);
}

function describeOrder(order: Order) {
  switch (order.status) {
    case "pending":
      console.log(`Заказ #${order.id} ожидает`);
      break;
    case "shipped":
      console.log(`Трекинг: ${order.trackingNumber}`);
      break;
    case "delivered":
      console.log(`Доставлен ${order.deliveredAt.toLocaleDateString()}`);
      break;
    default:
      assertNever(order);
  }
}

enum UserRole {
  Guest = "guest",
  User = "user",
  Admin = "admin",
}

const currentRole: UserRole = UserRole.Admin;

type UserId = number | string;

interface User {
  id: UserId;
  name: string;
  role: UserRole;
}

type PremiumUser = User & { subscription: "premium" };

type MaybeProduct = Product | null;

function createProduct(name: string, price: number): Product;
function createProduct(name: string, price: number, desc: string): Product;
function createProduct(name: string, price: number, desc?: string): Product {
  const product: Product = {
    id: Date.now(),
    name,
    price,
    tags: [],
  };

  if (desc !== undefined) {
    product.description = desc;
  }

  return product;
}

const apiResponse = { id: 42, name: "Test" } as Product;

class Cart {
  private items: Product[] = [];

  add(item: Product): void {
    this.items.push(item);
  }

  get total(): number {
    return this.items.reduce((sum, p) => sum + p.price, 0);
  }
}

function wrap<T>(value: T): { value: T } {
  return { value };
}

class Container<T> {
  constructor(public content: T) {}
}

type ProductUpdate = Partial<Product>;
type RequiredProduct = Required<Product>;
type FrozenProduct = Readonly<Product>;

const phone = createProduct("iPhone 15", 999, "Новый флагман");
const cart = new Cart();
cart.add(phone);
cart.add(laptop);

console.log("Корзина:", cart.total.toFixed(2), "€");
console.log("Роль:", currentRole);
console.log("Wrapped:", wrap<string>("hello").value);