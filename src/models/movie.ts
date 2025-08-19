import { Item } from "./item";

export default class Movie implements Item {
    constructor(
        public id: number,
        public name: string,
        public year: number,
        public country: string,
        public tagline: string,
        public genre: string[],
        public duration: number,
        public price: number
    ) {}
}