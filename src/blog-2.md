<!-- How do Generics allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in? -->

**Title:**
## Understanding TypeScript the concept of Generics

**Introduction**
Generics act like a type variables. Instead of hardcoding a specific type (like string or number) or using any, Generics allow a component to accept the type itself as an argument when used.

**Body Peragraph**
This ensures code reusability while keeping strict type safety.

* The Core Idea
Think a standard functions where arguments change values; with Generics, arguments change types. we use <T> to represent this placeholder type.

* Quick Example (Function)
We are creating one function with a generic that replaces creating many functions with string or number types. 

**Code**

```tsx
function getFirstItem<T>(arr: T[]): T {
  return arr[0];
}
const num = getFirstItem([1, 2, 3]);
const str = getFirstItem(["a", "b"]);
``` 

**Conculation**
Generics allow you to write the logic once using a placeholder <T>. When you pass data into it, TypeScript locks in that exact type on-the-fly, giving you 100% autocompletion and safety without rewriting code.