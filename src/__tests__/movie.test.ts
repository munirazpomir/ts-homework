import Movie from "../models/movie";

test("should create movie with correct fields", () => {
  const movie = new Movie(
    1,
    "Avengers",
    2012,
    "USA",
    "Avengers Assemble!",
    ["Action", "Sci-Fi"],
    137,
    500
  );

  expect(movie.name).toBe("Avengers");
  expect(movie.genre).toEqual(["Action", "Sci-Fi"]);
  expect(movie.price).toBe(500);
});