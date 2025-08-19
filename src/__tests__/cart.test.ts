import Cart from "../models/cart";
import Movie from "../models/movie";

test("should add items and return them", () => {
  const cart = new Cart();
  const movie = new Movie(1, "Avengers", 2012, "USA", "Tagline", ["Action"], 120, 500);

  cart.add(movie);

  expect(cart.getAll()).toEqual([movie]);
});

test("should calculate total without discount", () => {
  const cart = new Cart();
  cart.add(new Movie(1, "Avengers", 2012, "USA", "Tagline", ["Action"], 120, 500));
  cart.add(new Movie(2, "Thor", 2011, "USA", "Tagline", ["Fantasy"], 115, 400));

  expect(cart.getTotal()).toBe(900);
});

test("should calculate total with discount", () => {
  const cart = new Cart();
  cart.add(new Movie(1, "Avengers", 2012, "USA", "Tagline", ["Action"], 120, 500));
  cart.add(new Movie(2, "Thor", 2011, "USA", "Tagline", ["Fantasy"], 115, 400));

  expect(cart.getTotalWithDiscount(10)).toBe(810); // 900 - 10%
});

test("should remove item by id", () => {
  const cart = new Cart();
  const movie1 = new Movie(1, "Avengers", 2012, "USA", "Tagline", ["Action"], 120, 500);
  const movie2 = new Movie(2, "Thor", 2011, "USA", "Tagline", ["Fantasy"], 115, 400);

  cart.add(movie1);
  cart.add(movie2);

  cart.removeById(1);

  expect(cart.getAll()).toEqual([movie2]);
});