"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cart_1 = __importDefault(require("../models/cart"));
const movie_1 = __importDefault(require("../models/movie"));
test("should add items and return them", () => {
    const cart = new cart_1.default();
    const movie = new movie_1.default(1, "Avengers", 2012, "USA", "Tagline", ["Action"], 120, 500);
    cart.add(movie);
    expect(cart.getAll()).toEqual([movie]);
});
test("should calculate total without discount", () => {
    const cart = new cart_1.default();
    cart.add(new movie_1.default(1, "Avengers", 2012, "USA", "Tagline", ["Action"], 120, 500));
    cart.add(new movie_1.default(2, "Thor", 2011, "USA", "Tagline", ["Fantasy"], 115, 400));
    expect(cart.getTotal()).toBe(900);
});
test("should calculate total with discount", () => {
    const cart = new cart_1.default();
    cart.add(new movie_1.default(1, "Avengers", 2012, "USA", "Tagline", ["Action"], 120, 500));
    cart.add(new movie_1.default(2, "Thor", 2011, "USA", "Tagline", ["Fantasy"], 115, 400));
    expect(cart.getTotalWithDiscount(10)).toBe(810); // 900 - 10%
});
test("should remove item by id", () => {
    const cart = new cart_1.default();
    const movie1 = new movie_1.default(1, "Avengers", 2012, "USA", "Tagline", ["Action"], 120, 500);
    const movie2 = new movie_1.default(2, "Thor", 2011, "USA", "Tagline", ["Fantasy"], 115, 400);
    cart.add(movie1);
    cart.add(movie2);
    cart.removeById(1);
    expect(cart.getAll()).toEqual([movie2]);
});
