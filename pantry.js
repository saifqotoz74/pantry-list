// Pantry/fridge/freezer inventory. Each item has a quantity and a "par" level (how many you want on hand).
// Anything below par goes on the shopping list automatically, with how many to buy.
function shoppingList(items) {
  return items
    .filter((i) => Number(i.qty) < Number(i.par))
    .map((i) => ({ name: i.name, location: i.location, buy: Number(i.par) - Number(i.qty) }))
    .sort((a, b) => (a.location || "").localeCompare(b.location || "") || a.name.localeCompare(b.name));
}
function adjust(items, idx, delta) {
  return items.map((i, n) => (n === idx ? { ...i, qty: Math.max(0, Number(i.qty) + delta) } : i));
}
if (typeof module !== "undefined") module.exports = { shoppingList, adjust };
