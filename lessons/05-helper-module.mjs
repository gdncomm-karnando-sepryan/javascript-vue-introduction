// ============================================
// Lesson 05: Helper Module (imported by 05-modules-import-export.mjs)
// ============================================
// This file demonstrates EXPORTING.
// ============================================

// --- Named Exports ---
// Each export can be imported individually by name.

export const TAX_RATE = 0.1;

export const formatPrice = (amount) => {
  return `$${amount.toFixed(2)}`;
};

export const calculateTax = (price) => {
  return price * TAX_RATE;
};

export const categories = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen'];

// --- Default Export ---
// Each module can have ONE default export.
// It's the "main" thing this module provides.

class ProductService {
  constructor() {
    this.products = [];
  }

  addProduct(product) {
    this.products.push(product);
    return this;
  }

  getByCategory(category) {
    return this.products.filter((p) => p.category === category);
  }

  getTotal() {
    return this.products.reduce((sum, p) => sum + p.price, 0);
  }
}

export default ProductService;
