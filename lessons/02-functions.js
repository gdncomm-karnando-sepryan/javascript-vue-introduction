// ============================================
// Lesson 02: Functions
// ============================================
// Run: node lessons/02-functions.js
// ============================================

// --- Function Declaration ---
// Hoisted — can be called before it's defined in the file.
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet('Vue Developer'));

// --- Arrow Functions ---
// Shorter syntax, commonly used in Vue components.
const greetArrow = (name) => `Hello, ${name}!`;
console.log(greetArrow('Arrow Fan'));

// Multi-line arrow function
const calculateTotal = (price, quantity) => {
  const subtotal = price * quantity;
  const tax = subtotal * 0.1;
  return subtotal + tax;
};
console.log('Total:', calculateTotal(29.99, 2));

// --- Default Parameters ---
const createProduct = (name, price = 0, category = 'Uncategorized') => {
  return { name, price, category };
};

console.log('\n--- Default Parameters ---');
console.log(createProduct('Widget'));
console.log(createProduct('Gadget', 49.99, 'Electronics'));

// --- `this` Context ---
// Arrow functions do NOT have their own `this`.
// This matters in Vue Options API!

const product = {
  name: 'Laptop',
  price: 999,

  // Regular method — `this` refers to the object
  getInfo() {
    return `${this.name}: $${this.price}`;
  },

  // ❌ Arrow function — `this` is inherited from outer scope (not the object)
  getInfoArrow: () => {
    // `this` here is the module/global scope, NOT `product`
    return `${typeof this === 'undefined' ? 'undefined' : this.name}: $${typeof this === 'undefined' ? 'undefined' : this.price}`;
  },
};

console.log('\n--- this Context ---');
console.log('Regular method:', product.getInfo());    // "Laptop: $999"
console.log('Arrow method:', product.getInfoArrow());  // "undefined: $undefined"
console.log('→ In Vue Options API, always use regular functions for methods!');

// --- Callbacks ---
// Functions passed as arguments — used heavily in .map(), .filter(), etc.
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(function (n) {
  return n * 2;
});

// Same thing with arrow function (preferred)
const doubledArrow = numbers.map((n) => n * 2);

console.log('\n--- Callbacks ---');
console.log('Original:', numbers);
console.log('Doubled:', doubled);
console.log('Doubled (arrow):', doubledArrow);

// --- Higher-Order Function Example ---
// A function that returns a function
const createFormatter = (currency) => {
  return (amount) => `${currency}${amount.toFixed(2)}`;
};

const formatUSD = createFormatter('$');
const formatEUR = createFormatter('€');

console.log('\n--- Higher-Order Functions ---');
console.log(formatUSD(29.99));
console.log(formatEUR(24.50));
