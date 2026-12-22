// Week 6: callbacks, filter, map, and a little DOM
// Complete each TODO. Open the browser console to see Tasks 1-3.

// Task 1: Callback
// This function receives another function and calls it.
function welcome(name, callback) {
  callback(name);
}
 // TODO Write a function called sayHello that accepts a name and logs
// "Hello, " followed by that name. Then call welcome("Amina", sayHello).
function sayHello(name) {
  console.log("Hello, " + name);
}

welcome("Amina", sayHello);

// Tasks 2 and 3 use the same products as the page.
const products = [
  { name: "T-Shirt", price: 25, onSale: true },
  { name: "Hoodie", price: 60, onSale: false },
  { name: "Cap", price: 15, onSale: true }
];

// Task 2: Use filter with a callback to make an array of products
// whose onSale value is true. Log the new array.
// TODO:
const onSaleProducts = products.filter(function (product) {
  return product.onSale === true;
});
console.log(onSaleProducts);

// Task 3: Use map with a callback to make an array of all product names.
// Log the new array.
// TODO:
const productNames = products.map(function (product) {
  return product.name;
});
console.log(productNames);
// Task 4: Select #welcome-button and #message with querySelector.
// Add a click listener to the button. Inside the callback, change the
// message's textContent to "Welcome to Gabi Store!"
// TODO:
const welcomeButton = document.querySelector("#welcome-button");
const message = document.querySelector("#message");

welcomeButton.addEventListener("click", function () {
  message.textContent = "Welcome to Gabi Store!";
});
// Task 5: Select #add-button and #shopping-list with querySelector.
// On each button click, create an li, set its textContent to "T-Shirt",
// and append it to the shopping list with appendChild.
// TODO:
const addButton = document.querySelector("#add-button");
const shoppingList = document.querySelector("#shopping-list");

addButton.addEventListener("click", function () {
  const item = document.createElement("li");
  item.textContent = "T-Shirt";
  shoppingList.appendChild(item);
});
