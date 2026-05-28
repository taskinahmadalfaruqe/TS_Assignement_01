// Problem 1 find the even number
function filterEvenNumbers(numbers: number[]): number[] {
    return numbers.filter((num) => num % 2 === 0);
}
const evenNumbers = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(evenNumbers);

// Problem 2 reverse a string
function reverseString(input: string): string {
    return input.split("").reverse().join("");
}
const reversed = reverseString("typescript");
console.log(reversed);


// Problem 3 Find String or Number
type StringOrNumber = string | number;

function checkType(value: StringOrNumber): string {
    if (typeof value === "string") {
        return "String";
    }
    return "Number";
}

const stringCheck = checkType("Hello");
const numberCheck = checkType(42);
console.log(stringCheck);
console.log(numberCheck);


// Problem 4 generic function withobject and key
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}
const user = { id: 1, name: "John Doe", age: 21 };
console.log(getProperty(user, "name"));

