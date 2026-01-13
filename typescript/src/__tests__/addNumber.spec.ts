import addNumbers from "../index";
import fizzbuzz from "../fizzbuzz";
import arrayLeftRotation from "../arrayLeftRotation";

describe("addNumbers()", () => {
    it("adds two numbers", () => {
        expect(addNumbers(1, 2)).toEqual(3);
    });

    it("adds 3 numbers", () => {
        expect(addNumbers(1, 2, 3)).toEqual(6);
    });

    it("adds n numbers", () => {
        expect(addNumbers(1, 2, 3, 7, 8, 9, 157)).toEqual(187);
    });
});

describe("fizzbuzz()", () => {
    it("returns a number", () => {
        expect(fizzbuzz(2)).toEqual(2);
    });

    describe("when passing in a negative number", () => {
        it("throws an error", () => {
            expect(() => fizzbuzz(-3)).toThrow();
        });
    });

    describe("when the number is 3", () => {
        it("it returns 'Fizz'", () => {
            expect(fizzbuzz(3)).toEqual("Fizz");
        });
    });

    describe("when the number is 5", () => {
        it("it returns 'Buzz'", () => {
            expect(fizzbuzz(5)).toEqual("Buzz");
        });
    });

    describe("when the number is a multiple of 3 and 5", () => {
        it("it returns 'FizzBuzz'", () => {
            expect(fizzbuzz(15)).toEqual("FizzBuzz");
        });
    });
});

describe("arrayLeftRotation()", () => {
    // describe("for an array of length 5", () => {
    //     let("array", function () {
    //         return [1, 2, 3, 4, 5];
    //     });

    //     describe("rotates 2 times", () => {
    //         it("returns and array starting with 3", () => {
    //             expect(arrayLeftRotation($array)).toEql([3, 4, 5, 1, 2]);
    //         });
    //     });

    //     it("rotate 7 times", () => {
    //         expect(arrayLeftRotation($array)).toEql([3, 4, 5, 1, 2]);
    //     });

    //     it("rotates -4 times", () => {});
    // });

    describe("when the array has two elements", () => {
        describe("and we do 1 rotation", () => {
            it("it reverse the order", () => {
                arrayLeftRotation([1, 2], 1);
            });
        });
    });
});
