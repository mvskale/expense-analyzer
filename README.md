What did you predict for Warmup.js, and what did it print? Explain the first line and the error from Part B.
Output of the warmup.js file below

console.log(a);
var a = 5;
Output: undefined
Explanation: varibales declared with var keyword are hoisted at the top. During the initial parsing phase, the memory for varibale a is allocated in the execution context and undefined is assigned. So during the code execution phase, console log prints undefined even though the varibale is declared later in the code.

console.log(b);
let b = 10;
Output: ReferenceError: Cannot access 'b' before initialization
Explanation: variable declared with let is also hoisted at top but stays in temporal deadzone until variable initialization. Hence accessing a varibale declared with let before initilization throws reference error.

const original = [1, 2, 3];
const alias = original;
const copy = [...original];
alias[0] = 99;
console.log(original[0], copy[0]);
Output: 99 1
Explanation: Varibale Original is an Array. Array in javascripts are of object type and points to the reference. When we assigned original to alias varaible. Both the original and alias variable points to the same memory/reference. and copy varaible is copied using spread operators and creates a new copy instead if referecing to the original one.
alias at index 0, is assigned with value 99 changing the value at index 0 of original array also changes. Hence 99 is printed and copy[0] is a new array and hence console prints 1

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
Output: 3
Explanation: makeCounter forms a closure with the count varaible, the inner function remembers the scope of the outside function even after the outer function has complted it's execution. Hence the ouput is 3 after next() is called 3 times.

console.log(0 '0', 0 = '0');
Ouput: SyntaxError, missing ) after arguments
Explanation: console.log expects either the string or comma seperated strings and then the closing brackets.

Why did Loop finished print before Async read finished? Who did the reading while your loop was running?

How does tracker remember spent after createBudgetTracker has returned?
Ans: createBudgetTracker forms a closure with the spent variable. The inner function spend remembers the scope of the outer function createBudgetTracker even after the createBudgetTracker has already executed.

What does the ^ in front of the lodash version in package.json mean, and why is package-lock.json created?
Ans: The symbol caret ^ in front of any package/library version ensures the version starts from the specified version say
14.17.1 and it can have any next minor version until the next major version excluding the major version. E.g.
allowed versions are 14.18.0 but not 15.0.0 and hence 14.17.1 >= version < 15.0.0.
When we run the npm install, the npm reads the versions ranges from the package.json file and resolves the exact version to intsall based on ranges and created the lock file package-lock.json with the exact verion tree. It locks the exact version.
