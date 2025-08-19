"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const movie_1 = __importDefault(require("../models/movie"));
test("should create movie with correct fields", () => {
    const movie = new movie_1.default(1, "Avengers", 2012, "USA", "Avengers Assemble!", ["Action", "Sci-Fi"], 137, 500);
    expect(movie.name).toBe("Avengers");
    expect(movie.genre).toEqual(["Action", "Sci-Fi"]);
    expect(movie.price).toBe(500);
});
