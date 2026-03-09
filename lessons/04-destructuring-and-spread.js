// ============================================
// Lesson 04: Destructuring & Spread
// ============================================
// Run: node lessons/04-destructuring-and-spread.js
// ============================================

// --- Object Destructuring ---
// Extract properties from objects into variables.

const product = {
  id: 1,
  name: 'Mechanical Keyboard',
  price: 149.99,
  category: 'Electronics',
  inStock: true,
};

// Without destructuring
const productName = product.name;
const productPrice = product.price;
console.log('Without destructuring:', productName, productPrice);

// With destructuring
const { name, price, category } = product;
console.log('With destructuring:', name, price, category);

// Rename during destructuring
const { name: itemName, price: itemPrice } = product;
console.log('Renamed:', itemName, itemPrice);

// Default values
const { rating = 0, reviews = [] } = product;
console.log('Defaults:', rating, reviews);

// --- Array Destructuring ---
console.log('\n--- Array Destructuring ---');

const colors = ['red', 'green', 'blue', 'yellow'];

const [first, second] = colors;
console.log('First two:', first, second);

// Skip elements
const [, , third] = colors;
console.log('Third:', third);

// Swap variables
let a = 1;
let b = 2;
[a, b] = [b, a];
console.log('Swapped:', a, b); // 2, 1

// --- Spread Operator (...) ---
console.log('\n--- Spread Operator ---');

// Spread in arrays
const basics = ['HTML', 'CSS', 'JavaScript'];
const frontend = [...basics, 'Vue', 'React'];
console.log('Frontend stack:', frontend);

// Merge arrays
const team1 = ['Alice', 'Bob'];
const team2 = ['Charlie', 'Diana'];
const allMembers = [...team1, ...team2];
console.log('All members:', allMembers);

// Spread in objects
const defaults = { theme: 'light', language: 'en', pageSize: 20 };
const userPrefs = { theme: 'dark', pageSize: 50 };

// Later properties override earlier ones
const finalSettings = { ...defaults, ...userPrefs };
console.log('Merged settings:', finalSettings);
// { theme: 'dark', language: 'en', pageSize: 50 }

// --- Rest Parameters (...) ---
console.log('\n--- Rest Parameters ---');

// Collect remaining items
const [head, ...tail] = [10, 20, 30, 40, 50];
console.log('Head:', head);  // 10
console.log('Tail:', tail);  // [20, 30, 40, 50]

// Rest in objects
const { id, ...productWithoutId } = product;
console.log('ID:', id);
console.log('Rest:', productWithoutId);

// Rest in function parameters
const sum = (...numbers) => numbers.reduce((acc, n) => acc + n, 0);
console.log('Sum:', sum(1, 2, 3, 4, 5)); // 15

// --- Destructuring in Function Parameters ---
// Very common in Vue composables and event handlers.
console.log('\n--- Destructuring in Function Params ---');

const formatProduct = ({ name, price, category }) => {
  return `[${category}] ${name} — $${price.toFixed(2)}`;
};

console.log(formatProduct(product));

// With defaults in params
const createConfig = ({ host = 'localhost', port = 3000, debug = false } = {}) => {
  return { host, port, debug };
};

console.log(createConfig({ port: 8080 }));
console.log(createConfig()); // All defaults
