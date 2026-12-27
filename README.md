# JavaScript Exercise Answers

## Warm-up: Hoisting and Variables

### 1. `var` hoisting

**Code:**

```javascript
console.log(a);
var a = 5;
```

**Output:**

```text
undefined
```

**Explanation:**

Variables declared with `var` are hoisted to the top of their scope. During the initial parsing phase, memory is allocated for `a` and it is initialized with `undefined`. Later, when the code executes, `console.log(a)` runs before `a` is assigned `5`, so it prints `undefined`.

### 2. `let` and the temporal dead zone

**Code:**

```javascript
console.log(b);
let b = 10;
```

**Output:**

```text
ReferenceError: Cannot access 'b' before initialization
```

**Explanation:**

Variables declared with `let` are hoisted but remain in the temporal dead zone until they are initialized. Accessing `b` before the initialization statement runs throws a `ReferenceError`.

## Arrays and References

**Code:**

```javascript
const original = [1, 2, 3];
const alias = original;
const copy = [...original];

alias[0] = 99;

console.log(original[0], copy[0]);
```

**Output:**

```text
99 1
```

**Explanation:**

Arrays are objects whose variables contain references to the array's memory location. Assigning `original` to `alias` makes both variables reference the same array, so changing `alias[0]` also changes `original[0]`.

The spread operator creates a shallow copy. The `copy` array is a separate array, so changing `alias[0]` does not change `copy[0]`.

## Closures: Counter

**Code:**

```javascript
function makeCounter() {
  let count = 0;

  return () => {
    count++;
    return count;
  };
}

const next = makeCounter();

next();
next();
console.log(next());
```

**Output:**

```text
3
```

**Explanation:**

`makeCounter` creates a closure around the `count` variable. The returned function retains access to `count` even after `makeCounter` has finished executing. Calling `next()` three times increments `count` to `3`, which is then printed.

## Console Syntax Error

**Code:**

```javascript
console.log(0 '0', 0 = '0');
```

**Output:**

```text
SyntaxError: missing ) after argument list
```

**Explanation:**

The first argument is missing a comma or another valid operator between `0` and `'0'`. In addition, `0 = '0'` attempts to assign a value to a literal, which is invalid. A valid call could use a comma between argument values:

```javascript
console.log(0, '0');
```

## Asynchronous JavaScript

**Question:** Why does "Loop finished" print before "Async read finished"? Who performs the reading while the loop is running?

**Answer:**

The loop runs synchronously on the JavaScript main thread. The asynchronous read is delegated to the runtime or to the operating system, and its callback is queued until the call stack is empty. The loop therefore finishes before the asynchronous read callback runs and prints "Async read finished".

## Closures: Budget Tracker

**Question:** How does `tracker` remember `spent` after `createBudgetTracker` has returned?

**Code:**

```javascript
function createBudgetTracker() {
  let spent = 0;

  return {
    spend(amount) {
      spent += amount;
      return spent;
    }
  };
}

const tracker = createBudgetTracker();
```

**Answer:**

`createBudgetTracker` forms a closure around `spent`. The returned `spend` function retains access to the variable's lexical environment even after `createBudgetTracker` has returned, so subsequent calls continue updating the same `spent` value.

## npm Versions and Package Locks

**Question:** What does `^` mean in a lodash version in `package.json`, and why is `package-lock.json` created?

**Answer:**

A caret range allows compatible updates for a package.

For example:

```text
^14.17.1
```

allows versions from `14.17.1` up to, but not including, `15.0.0`:

```text
>=14.17.1 <15.0.0
```

This allows compatible minor and patch updates while excluding the next major version.

Running `npm install` reads version ranges from `package.json`, resolves the dependency tree, and creates `package-lock.json`. The lock file records the exact resolved versions and dependency structure, making installations reproducible across environments.
