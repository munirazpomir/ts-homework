"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Cart {
    constructor() {
        this.items = [];
    }
    add(item) {
        this.items.push(item);
    }
    getAll() {
        return [...this.items];
    }
    getTotal() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }
    getTotalWithDiscount(discount) {
        return this.getTotal() * (1 - discount / 100);
    }
    removeById(id) {
        this.items = this.items.filter(item => item.id !== id);
    }
}
exports.default = Cart;
