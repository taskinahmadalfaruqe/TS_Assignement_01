<!-- Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? Explain the concept of type narrowing. -->

**Tite:**
## Why We Called `any` as a Type Safety hole?

**Introduction:**
Simply: when us use `any` we disabling the core objective of TypeScript
when we use `any` then:
* It will crash our project at run time. 
* It is permitted to use any kind of property or method that is no longer available.
* Now you are free to use any type. TypeScript effectively stops concerning itself.

**Code:**
```tsx
let userData: any = "Hello World"; 
userData.hello();
```
**Conculation:**
Here, TypeScript imposes no restrictions at compile time.



## Why is `unknown` safer for unexpected data?

**Introduction**
Like `any`, the `unknown` type can accept any kind of value (such as a string, number, or object). However, the difference is that `unknown` is extremely careful.

when we use `any` then:
* TypeScript will not allow  to use that variable directly or access any of its properties.
* TypeScript will say: "I don't know what is actually inside this. First, verify what its type is, and then use it."

**code**
```tsx
let apiResponse: unknown = "Hello World";
apiResponse.toUpperCase(); 
if (typeof apiResponse === "string") {
    console.log(apiResponse.toUpperCase());
}
```

**Conculation**
Since `unknown` prevents us from running code without prior validation, it protects our application from runtime crashes and serves as a much safer.


## Type Nerrowing

**Introduction**
Type nerrowing means javascript logic like as `if,else, typeof`. its make the large variable in a small variable with a fixed process. 
its manily use in primitive section:
* Primitive Type with `typeof`.

**code**
```tsx
let value: string | number = "Hello";
if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```
**Conculation**
Type narrowing using JavaScript conditionals to narrow down the scope of TypeScript's doubt, ensuring that the code does not crash at runtime.