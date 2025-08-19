import { Item } from "./item";

export default class Cart {
    private items: Item[] =[];

    add(item: Item): void {
        this.items.push(item);
    }

    getAll(): Item[] {
        return [...this.items];
    }

    getTotal(): number {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }

    getTotalWithDiscount(discount: number): number {
        return this.getTotal() * (1 - discount / 100);
    }

    removeById(id: number): void {
        this.items = this.items.filter(item => item.id !== id);
    }
}