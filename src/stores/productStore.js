import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

export const useProductStore = defineStore('products', () => {
  // --- State ---
  const products = ref([]);
  const currentProduct = ref(null);
  const loading = ref(false);
  const error = ref(null);
  const searchQuery = ref('');
  const selectedCategory = ref('All');

  // --- Getters (computed) ---
  const filteredProducts = computed(() => {
    return products.value
      .filter((p) => {
        if (selectedCategory.value && selectedCategory.value !== 'All') {
          return p.category === selectedCategory.value;
        }
        return true;
      })
      .filter((p) =>
        p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
      );
  });

  const categories = computed(() => {
    const cats = [...new Set(products.value.map((p) => p.category))];
    return ['All', ...cats.sort()];
  });

  // --- Actions ---
  async function fetchProducts() {
    loading.value = true;
    error.value = null;

    try {
      const params = new URLSearchParams();
      // We filter client-side via computed, but the API also supports server-side filtering
      const response = await fetch('/api/products');
      const data = await response.json();
      products.value = data.products;
    } catch (err) {
      error.value = 'Failed to load products. Please try again.';
      console.error('fetchProducts error:', err);
    } finally {
      loading.value = false;
    }
  }

  async function fetchProductById(id) {
    loading.value = true;
    error.value = null;
    currentProduct.value = null;

    try {
      const response = await fetch(`/api/products/${id}`);

      if (!response.ok) {
        throw new Error('Product not found');
      }

      const data = await response.json();
      currentProduct.value = data.product;
    } catch (err) {
      error.value = err.message || 'Failed to load product.';
      console.error('fetchProductById error:', err);
    } finally {
      loading.value = false;
    }
  }

  return {
    // State
    products,
    currentProduct,
    loading,
    error,
    searchQuery,
    selectedCategory,
    // Getters
    filteredProducts,
    categories,
    // Actions
    fetchProducts,
    fetchProductById,
  };
});
