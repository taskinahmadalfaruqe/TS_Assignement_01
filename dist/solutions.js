"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Problem 1 find the even number
function filterEvenNumbers(numbers) {
    return numbers.filter((num) => num % 2 === 0);
}
const evenNumbers = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(evenNumbers);
// Problem 2 reverse a string
function reverseString(input) {
    return input.split("").reverse().join("");
}
const reversed = reverseString("typescript");
console.log(reversed);
function checkType(value) {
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
function getProperty(obj, key) {
    return obj[key];
}
const user = { id: 1, name: "John Doe", age: 21 };
console.log(getProperty(user, "name"));
function toggleReadStatus(book) {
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
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
class Student extends Person {
    grade;
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}
const student = new Student("Alice", 20, "A");
const studentDetails = student.getDetails();
console.log(studentDetails);
// Problem 7 intersction with 2 number arrays
function getIntersection(arr1, arr2) {
    return arr1.filter((value) => arr2.includes(value));
}
const intersectionElements = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
console.log(intersectionElements);
//# sourceMappingURL=solutions.js.map