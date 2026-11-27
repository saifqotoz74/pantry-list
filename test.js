const assert = require("assert");
const { shoppingList, adjust } = require("./pantry");
let items = [
  { name: "Eggs", location: "Fridge", qty: 2, par: 6 },
  { name: "Rice", location: "Pantry", qty: 3, par: 2 },
  { name: "Peas", location: "Freezer", qty: 1, par: 1 },
  { name: "Butter", location: "Fridge", qty: 0, par: 1 },
];
assert.deepStrictEqual(shoppingList(items), [
  { name: "Butter", location: "Fridge", buy: 1 },
  { name: "Eggs", location: "Fridge", buy: 4 },
]);
items = adjust(items, 2, -1); // use the last peas
assert.strictEqual(items[2].qty, 0);
assert.strictEqual(shoppingList(items).find((x) => x.name === "Peas").buy, 1);
items = adjust(items, 2, -5);
assert.strictEqual(items[2].qty, 0); // never negative
assert.strictEqual(items[0].qty, 2); // other items untouched
console.log("ok");
