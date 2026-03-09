<!--
  ProductList.vue — Main product grid with search/filter
  Demonstrates: v-for, v-if, v-show, component composition, store usage
-->
<template>
  <div class="product-list-page">
    <!-- Search & Filter -->
    <SearchFilter />

    <!-- API Style Toggle -->
    <div class="api-toggle">
      <label>
        <input type="checkbox" v-model="useCompositionApi" />
        Use Composition API cards
      </label>
    </div>

    <!-- Lifecycle Demo Toggle -->
    <div class="lifecycle-toggle">
      <button class="btn btn-outline" @click="showLifecycleDemo = !showLifecycleDemo">
        {{ showLifecycleDemo ? 'Hide' : 'Show' }} Lifecycle Demo
      </button>
    </div>

    <!-- Lifecycle Demo (conditional rendering) -->
    <LifecycleDemo v-if="showLifecycleDemo" />

    <!-- Loading State -->
    <div v-if="store.loading" class="loading">
      <p>Loading products...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="store.error" class="error">
      <p>{{ store.error }}</p>
      <button class="btn btn-primary" @click="store.fetchProducts()">Retry</button>
    </div>

    <!-- Empty State -->
    <div v-else-if="store.filteredProducts.length === 0" class="empty">
      <p>No products found matching your criteria.</p>
    </div>

    <!-- Product Grid -->
    <div v-else class="product-grid">
      <template v-if="useCompositionApi">
        <ProductCardComposition
          v-for="product in store.filteredProducts"
          :key="product.id"
          :product="product"
        />
      </template>
      <template v-else>
        <ProductCard
          v-for="product in store.filteredProducts"
          :key="product.id"
          :product="product"
        />
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useProductStore } from '../stores/productStore';
import ProductCard from '../components/ProductCard.vue';
import ProductCardComposition from '../components/ProductCardComposition.vue';
import SearchFilter from '../components/SearchFilter.vue';
import LifecycleDemo from '../components/LifecycleDemo.vue';

const store = useProductStore();
const useCompositionApi = ref(false);
const showLifecycleDemo = ref(false);

onMounted(() => {
  // Only fetch if we don't already have products (preserves state on back-navigation)
  if (store.products.length === 0) {
    store.fetchProducts();
  }
});
</script>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.api-toggle {
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.api-toggle label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.lifecycle-toggle {
  margin-bottom: 1rem;
}

.loading,
.error,
.empty {
  text-align: center;
  padding: 3rem 1rem;
  color: var(--color-text-light);
}

.error {
  color: #e74c3c;
}
</style>
