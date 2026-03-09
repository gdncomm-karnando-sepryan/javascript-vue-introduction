// ============================================
// Lesson 07: Array Methods for Vue
// ============================================
// Run: node lessons/07-array-methods-for-vue.js
// ============================================
// These methods are used EVERYWHERE in Vue apps:
// - v-for renders .map() results
// - Computed properties use .filter(), .find()
// - Pinia stores use .reduce() for aggregation

const products = [
  { id: 1, name: 'Wireless Headphones', price: 79.99, category: 'Electronics', rating: 4.5 },
  { id: 2, name: 'Running Shoes', price: 129.99, category: 'Clothing', rating: 4.2 },
  { id: 3, name: 'JavaScript: The Good Parts', price: 25.0, category: 'Books', rating: 4.8 },
  { id: 4, name: 'Coffee Maker', price: 59.99, category: 'Home & Kitchen', rating: 4.0 },
  { id: 5, name: 'Mechanical Keyboard', price: 149.99, category: 'Electronics', rating: 4.7 },
  { id: 6, name: 'Winter Jacket', price: 199.99, category: 'Clothing', rating: 4.3 },
  { id: 7, name: 'Clean Code', price: 35.0, category: 'Books', rating: 4.6 },
  { id: 8, name: 'Desk Lamp', price: 39.99, category: 'Home & Kitchen', rating: 3.9 },
];

// --- .map() — Transform each item ---
// Returns a NEW array with the same length.
// In Vue: rendering lists, formatting data.

console.log('--- .map() ---');
const productNames = products.map((p) => p.name);
console.log('Names:', productNames);

const priceLabels = products.map((p) => `${p.name}: $${p.price.toFixed(2)}`);
console.log('Price labels:', priceLabels);

// --- .filter() — Keep items that match ---
// Returns a NEW array (possibly shorter).
// In Vue: search, category filtering, computed properties.

console.log('\n--- .filter() ---');
const electronics = products.filter((p) => p.category === 'Electronics');
console.log('Electronics:', electronics.map((p) => p.name));

const affordable = products.filter((p) => p.price < 50);
console.log('Under $50:', affordable.map((p) => `${p.name} ($${p.price})`));

// Combining filter + map (very common in Vue)
const expensiveNames = products
  .filter((p) => p.price > 100)
  .map((p) => p.name);
console.log('Expensive items:', expensiveNames);

// --- .find() — Get first match ---
// Returns a single item (or undefined).
// In Vue: finding a product by ID, route params.

console.log('\n--- .find() ---');
const keyboard = products.find((p) => p.name.includes('Keyboard'));
console.log('Found:', keyboard);

const notFound = products.find((p) => p.id === 999);
console.log('Not found:', notFound); // undefined

// --- .findIndex() ---
const keyboardIndex = products.findIndex((p) => p.name.includes('Keyboard'));
console.log('Keyboard index:', keyboardIndex);

// --- .some() and .every() ---
console.log('\n--- .some() / .every() ---');
const hasExpensive = products.some((p) => p.price > 100);
console.log('Has expensive items:', hasExpensive); // true

const allInStock = products.every((p) => p.price > 0);
console.log('All have prices:', allInStock); // true

// --- .reduce() — Accumulate into a single value ---
// In Vue: totals, grouping, aggregation.

console.log('\n--- .reduce() ---');

// Sum prices
const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
console.log('Total price: $' + totalPrice.toFixed(2));

// Group by category
const grouped = products.reduce((groups, product) => {
  const cat = product.category;
  if (!groups[cat]) groups[cat] = [];
  groups[cat].push(product.name);
  return groups;
}, {});
console.log('Grouped by category:', grouped);

// Count per category
const counts = products.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] || 0) + 1;
  return acc;
}, {});
console.log('Category counts:', counts);

// --- .sort() (mutates! use spread first) ---
console.log('\n--- .sort() ---');
const byPrice = [...products].sort((a, b) => a.price - b.price);
console.log(
  'By price (asc):',
  byPrice.map((p) => `${p.name}: $${p.price}`)
);

const byRating = [...products].sort((a, b) => b.rating - a.rating);
console.log(
  'By rating (desc):',
  byRating.map((p) => `${p.name}: ${p.rating}`)
);

// --- .includes() ---
console.log('\n--- .includes() ---');
const categories = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen'];
console.log('Has Books:', categories.includes('Books'));
console.log('Has Toys:', categories.includes('Toys'));

// --- Chaining Example (like our Pinia store) ---
console.log('\n--- Chaining (Real App Pattern) ---');

const searchQuery = 'e';
const selectedCategory = 'Electronics';

const filteredProducts = products
  .filter((p) => selectedCategory === 'All' || p.category === selectedCategory)
  .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  .sort((a, b) => b.rating - a.rating);

console.log(`Search "${searchQuery}" in ${selectedCategory}:`);
filteredProducts.forEach((p) => {
  console.log(`  ${p.name} — $${p.price} (${p.rating}★)`);
});
console.log('→ This is exactly how filtering works in our product catalog!');
