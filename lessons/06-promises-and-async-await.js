// ============================================
// Lesson 06: Promises & Async/Await
// ============================================
// Run: node lessons/06-promises-and-async-await.js
// ============================================

// --- What is a Promise? ---
// A Promise represents a value that may not be available yet.
// States: pending → fulfilled (resolved) OR rejected

// Creating a promise manually
const fetchProduct = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: 'Widget', price: 29.99 });
      } else {
        reject(new Error('Invalid product ID'));
      }
    }, 500);
  });
};

// --- Using .then()/.catch() ---
console.log('--- Promise with .then()/.catch() ---');
console.log('Fetching product...');

fetchProduct(1)
  .then((product) => {
    console.log('Got product:', product);
    return product.price * 1.1; // Chain another operation
  })
  .then((priceWithTax) => {
    console.log('Price with tax:', priceWithTax.toFixed(2));
  })
  .catch((error) => {
    console.error('Error:', error.message);
  })
  .finally(() => {
    console.log('Fetch complete (runs always).\n');
  });

// --- Async/Await ---
// Syntactic sugar over Promises — looks like synchronous code.

const fetchProductAsync = async (id) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, name: `Product #${id}`, price: 19.99 + id * 10 });
    }, 300);
  });
};

const demo = async () => {
  console.log('--- Async/Await ---');

  // Basic usage
  const product = await fetchProductAsync(1);
  console.log('Awaited product:', product);

  // --- try/catch for error handling ---
  console.log('\n--- Error Handling ---');
  try {
    const result = await fetchProduct(-1); // Will reject
    console.log(result); // Never reached
  } catch (error) {
    console.log('Caught error:', error.message);
  }

  // --- Promise.all (parallel) ---
  console.log('\n--- Promise.all (parallel fetch) ---');
  const start = Date.now();

  const [p1, p2, p3] = await Promise.all([
    fetchProductAsync(1),
    fetchProductAsync(2),
    fetchProductAsync(3),
  ]);

  const elapsed = Date.now() - start;
  console.log('Products:', [p1.name, p2.name, p3.name]);
  console.log(`Fetched 3 products in ~${elapsed}ms (parallel, not 900ms!)`);

  // --- Sequential vs Parallel ---
  console.log('\n--- Sequential (slower) ---');
  const startSeq = Date.now();
  const s1 = await fetchProductAsync(1);
  const s2 = await fetchProductAsync(2);
  const s3 = await fetchProductAsync(3);
  const elapsedSeq = Date.now() - startSeq;
  console.log(`Sequential: ~${elapsedSeq}ms for 3 products`);
  console.log('→ Use Promise.all when requests are independent!');

  // --- Real-World Pattern (like in our Vue app) ---
  console.log('\n--- Real-World Fetch Pattern ---');

  const fetchProducts = async () => {
    let loading = true;
    let error = null;
    let products = [];

    try {
      // In our app: await fetch('/api/products')
      products = await Promise.all([
        fetchProductAsync(1),
        fetchProductAsync(2),
      ]);
    } catch (err) {
      error = err.message;
    } finally {
      loading = false;
    }

    return { products, loading, error };
  };

  const result = await fetchProducts();
  console.log('Result:', result);
  console.log('→ This is exactly how our Pinia store works!');
};

// Run the async demo (after the .then() chain finishes)
setTimeout(demo, 1500);
