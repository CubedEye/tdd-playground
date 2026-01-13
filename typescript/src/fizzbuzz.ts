export default function fizzbuzz(i: number) {
    if (i < 0) {
        throw new TypeError("n can't be negative");
    }

    return (i % 3 ? "" : "Fizz") + (i % 5 ? "" : "Buzz") || i;
}
