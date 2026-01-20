"use strict";
const age = 19;
const username = "Вячеслав";
const isStudent = true;
let score = null;
let nickname = undefined;
const laptop = {
    id: 1,
    name: "MacBook Pro",
    price: 1899,
    tags: ["apple", "laptop", "pro"],
};
let mystery = 42;
mystery = "теперь строка";
mystery = true;
let input = "user input";
if (typeof input === "string") {
    console.log(input.toUpperCase());
}
function crash(msg) {
    throw new Error(msg);
}
function printProduct(p) {
    console.log(`${p.name} — €${p.price}`);
}
function showValue(x) {
    if (x === null)
        return;
    if (typeof x === "string") {
        console.log("строка:", x.length);
    }
    else {
        console.log("число:", x.toFixed(2));
    }
}
function greet(value) {
    if (!value)
        return;
    console.log("Привет,", value);
}
function assertNever(value) {
    throw new Error(`Необработанный случай: ${value}`);
}
function describeOrder(order) {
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
var UserRole;
(function (UserRole) {
    UserRole["Guest"] = "guest";
    UserRole["User"] = "user";
    UserRole["Admin"] = "admin";
})(UserRole || (UserRole = {}));
const currentRole = UserRole.Admin;
function createProduct(name, price, desc) {
    const product = {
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
const apiResponse = { id: 42, name: "Test" };
class Cart {
    items = [];
    add(item) {
        this.items.push(item);
    }
    get total() {
        return this.items.reduce((sum, p) => sum + p.price, 0);
    }
}
function wrap(value) {
    return { value };
}
class Container {
    content;
    constructor(content) {
        this.content = content;
    }
}
const phone = createProduct("iPhone 15", 999, "Новый флагман");
const cart = new Cart();
cart.add(phone);
cart.add(laptop);
console.log("Корзина:", cart.total.toFixed(2), "€");
console.log("Роль:", currentRole);
console.log("Wrapped:", wrap("hello").value);
//# sourceMappingURL=index.js.map