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

// Problem 5 interface and type intersection with book example
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}
interface ReadableBook extends Book {
    isRead: boolean;
}

function toggleReadStatus(book: Book): Book & ReadableBook {
    return {
        ...book,
        isRead: true,
    };
}
const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
const readBook = toggleReadStatus(myBook);
console.log(readBook);



// Problem 6  class and subclass with student example
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}

const student = new Student("Alice", 20, "A");
const studentDetails = student.getDetails();
console.log(studentDetails);


// Problem 7 intersction with 2 number arrays
function getIntersection(arr1: number[], arr2: number[]): number[] {
    return arr1.filter((value) => arr2.includes(value));
}
const intersectionElements = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
console.log(intersectionElements);