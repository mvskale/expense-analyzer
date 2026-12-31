const fs = require("fs");
const _ = require("lodash");

const parseExpenses = (text) => {
  return text
    .trim()
    .split("\n")
    .map((line) => {
      const parts = line.trim().split(",");
      return {
        category: parts[0],
        amount: Number(parts[1]),
      };
    });
};

console.time("sync read");

const text = fs.readFileSync("expenses.txt", "UTF-8");

console.timeEnd("sync read");

const expenses = parseExpenses(text);

console.log("First expense:", expenses[0]);

// ---------- Step 4: higher-order functions ----------
// TODO: totalSpent - use reduce (initial value 0) to add up every amount
// TODO: bigExpenses - use filter to keep expenses with amount > 500
// TODO: withFee - use map to return NEW objects with a flat Rs 50 delivery fee
//       added to the amount. Use the spread operator { ...e, amount: ... }
//       so the original objects are not changed.
const totalSpent = expenses.reduce((acc, a) => acc + a.amount, 0);
console.log(totalSpent);

const bigExpenses = expenses.filter((item) => item.amount > 500);
console.log(bigExpenses);

const withFee = expenses.map((item) => ({ ...item, amount: item.amount + 50 }));
console.log(withFee);

// ---------- Step 5: totals per category ----------
const totalsByCategory = {};
// TODO: loop over expenses with for...of. For each one:
//       if totalsByCategory[e.category] is undefined, set it to 0 first,
//       then add e.amount to it.

for (const ele of expenses) {
  totalsByCategory[ele.category] =
    (totalsByCategory[ele.category] || 0) + ele.amount;
}
console.log(totalsByCategory);

// ---------- Step 6: switch and ternary ----------
function budgetNote(category) {
  // TODO: use a switch with break. 'food' -> 'Daily need', 'travel' -> 'Commute',
  //       'books' -> 'Study', and a default of 'Other'. Return the text.
  let note = "";
  switch (category) {
    case "food":
      note = "Daily need";
      break;
    case "travel":
      note = "Commute";
      break;
    case "books":
      note = "Study";
      break;
    default:
      note = "Other";
      break;
  }
  return note;
}

const categories = ["food", "travel", "books", "entertainment"];
// TODO: use categories.forEach. For each category, print one line with a
//       template literal, for example:
//       food (Daily need): Rs 940 - OK
//       Use ONE ternary to print 'OVER 1500' instead of 'OK' when the total > 1500.
categories.forEach((item) => {
  const total = totalsByCategory[item];
  let text = `${item} (${budgetNote(item)}): Rs ${total} - ${total > 1500 ? "Over 1500" : "OK"}`;
  console.log(text);
});

// ---------- Step 7: closure ----------
function createBudgetTracker(limit) {
  // TODO: declare a variable spent = 0 here, then return a function spend(amount)
  //       that adds amount to spent and returns:
  //       Remaining: ${...}  or  Over budget by ${...}
  let spent = 0;
  const spend = (amount) => {
    spent = amount + spent;
    if (limit - spent >= 0) {
      return `Remaining: ${limit - spent}`;
    }
    return `Over budget by ${spent - limit}`;
  };
  return spend;
}
const tracker = createBudgetTracker(1000);
console.log(tracker(300));
console.log(tracker(500));
console.log(tracker(400));

// ---------- Step 8: read the file asynchronously ----------
// TODO: use fs.readFile('expenses.txt', 'utf8', callback). The callback takes (err, data).
//       If err, log it and return. Otherwise log 'Async read finished'.
// TODO: right after the fs.readFile call, run a for loop that counts to 1000000
//       and log 'Loop finished'. Note which message prints first.

const newTxt = fs.readFile("expenses.txt", "utf-8", (err, data) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("Async read finished");
});

for (let i = 0; i < 100000000; ) {
  i++;
}
console.log("Loop finished");
