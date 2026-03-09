// ============================================
// Lesson 03: Arrays & Objects
// ============================================
// Run: node lessons/03-arrays-and-objects.js
// ============================================

// --- Object Literals ---
const product = {
  id: 1,
  name: 'Wireless Headphones',
  price: 79.99,
  category: 'Electronics',
  inStock: true,
};

console.log('--- Object Literals ---');
console.log('Product:', product);
console.log('Name:', product.name);          // Dot notation
console.log('Price:', product['price']);      // Bracket notation

// --- Shorthand Property Names ---
const name = 'Smart Watch';
const price = 199.99;
const category = 'Electronics';

// Instead of { name: name, price: price, category: category }
const watch = { name, price, category };
console.log('\nShorthand:', watch);

// --- Computed Property Names ---
const fieldName = 'color';
const shirt = {
  name: 'T-Shirt',
  [fieldName]: 'blue', // Dynamic key
};
console.log('Computed key:', shirt);

// --- Array Literals ---
const categories = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen'];
console.log('\n--- Arrays ---');
console.log('Categories:', categories);
console.log('First:', categories[0]);
console.log('Length:', categories.length);

// --- Iterating ---
console.log('\nfor...of loop:');
for (const cat of categories) {
  console.log(' -', cat);
}

console.log('\nforEach:');
categories.forEach((cat, index) => {
  console.log(`  ${index}: ${cat}`);
});

// --- Object.keys / Object.values / Object.entries ---
console.log('\n--- Object Iteration ---');
console.log('Keys:', Object.keys(product));
console.log('Values:', Object.values(product));
console.log('Entries:');
for (const [key, value] of Object.entries(product)) {
  console.log(`  ${key}: ${value}`);
}

// --- Immutability Patterns ---
// In Vue, we often need new arrays/objects instead of mutating existing ones.

console.log('\n--- Immutability ---');

// ❌ Mutation — modifies the original array
const fruits = ['apple', 'banana'];
fruits.push('cherry');
console.log('After push (mutates):', fruits);

// ✅ Spread — creates a new array
const moreFruits = [...fruits, 'date'];
console.log('Spread (new array):', moreFruits);
console.log('Original unchanged?', fruits.length === 3); // true, original has 3

// ✅ Spread — creates a new object
const updatedProduct = { ...product, price: 69.99, onSale: true };
console.log('\nOriginal product price:', product.price);       // 79.99
console.log('Updated product price:', updatedProduct.price);   // 69.99
console.log('→ Original is not modified!');

// --- Nested Objects (shallow copy warning) ---
const order = {
  id: 101,
  customer: { name: 'Alice', email: 'alice@example.com' },
};

const orderCopy = { ...order };
orderCopy.customer.name = 'Bob'; // ⚠️ Also changes `order.customer.name`!

console.log('\n--- Shallow Copy Warning ---');
console.log('Original customer:', order.customer.name); // "Bob" — shared reference!
console.log('→ Spread only does a SHALLOW copy. Nested objects are still shared.');
