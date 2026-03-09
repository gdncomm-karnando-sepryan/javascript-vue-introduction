<!--
  SearchFilter.vue — Search + Category Filter
  Demonstrates: v-model, v-for, two-way binding with Pinia store
-->
<template>
  <div class="search-filter">
    <div class="search-box">
      <input
        type="text"
        v-model="store.searchQuery"
        placeholder="Search products..."
        class="search-input"
      />
      <span v-show="store.searchQuery" class="clear-btn" @click="store.searchQuery = ''">
        ✕
      </span>
    </div>

    <div class="category-filter">
      <button
        v-for="category in store.categories"
        :key="category"
        :class="['category-btn', { active: store.selectedCategory === category }]"
        @click="store.selectedCategory = category"
      >
        {{ category }}
      </button>
    </div>

    <p class="result-count">
      {{ store.filteredProducts.length }} product{{ store.filteredProducts.length !== 1 ? 's' : '' }} found
    </p>
  </div>
</template>

<script setup>
import { useProductStore } from '../stores/productStore';

const store = useProductStore();
</script>

<style scoped>
.search-filter {
  margin-bottom: 1.5rem;
}

.search-box {
  position: relative;
  margin-bottom: 1rem;
}

.search-input {
  width: 100%;
  padding: 0.75rem 2.5rem 0.75rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.search-input:focus {
  border-color: var(--color-primary);
}

.clear-btn {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: var(--color-text-light);
  font-size: 1rem;
}

.category-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.category-btn {
  padding: 0.4rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: white;
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 0.2s;
}

.category-btn:hover {
  border-color: var(--color-primary);
}

.category-btn.active {
  background: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
}

.result-count {
  font-size: 0.85rem;
  color: var(--color-text-light);
  margin: 0;
}
</style>
