// ============================================
// Lesson 05: Modules — Import & Export
// ============================================
// Run: node lessons/05-modules-import-export.mjs
// ============================================
// Note: Uses .mjs extension to enable ES module syntax in Node.js.
// In a Vite/Vue project, ES modules work out of the box.

// --- Named Imports ---
// Import specific exports by their exact name.
import { formatPrice, calculateTax, TAX_RATE, categories } from './05-helper-module.mjs';

console.log('--- Named Imports ---');
console.log('TAX_RATE:', TAX_RATE);
console.log('Format $29.99:', formatPrice(29.99));
console.log('Tax on $100:', formatPrice(calculateTax(100)));
console.log('Categories:', categories);

// --- Default Import ---
// Import the default export — you can name it anything you want.
import ProductService from './05-helper-module.mjs';

console.log('\n--- Default Import ---');
const service = new ProductService();
service
  .addProduct({ name: 'Laptop', price: 999, category: 'Electronics' })
  .addProduct({ name: 'T-Shirt', price: 25, category: 'Clothing' })
  .addProduct({ name: 'Mouse', price: 49, category: 'Electronics' });

console.log('Electronics:', service.getByCategory('Electronics'));
console.log('Total:', formatPrice(service.getTotal()));

// --- Renaming Imports ---
// Use `as` to rename an import (avoid naming conflicts).
import { formatPrice as formatMoney } from './05-helper-module.mjs';

console.log('\n--- Renamed Import ---');
console.log('formatMoney:', formatMoney(42));

// --- Import All (namespace) ---
import * as helpers from './05-helper-module.mjs';

console.log('\n--- Namespace Import ---');
console.log('All exports:', Object.keys(helpers));
console.log('Using namespace:', helpers.formatPrice(99.99));

// --- Key Takeaways ---
console.log('\n--- Module Takeaways ---');
console.log('1. Named exports: import { name } from "..."');
console.log('2. Default export: import AnyName from "..."');
console.log('3. Rename: import { name as alias } from "..."');
console.log('4. Namespace: import * as ns from "..."');
console.log('5. In Vue: components, stores, composables all use ES modules');
