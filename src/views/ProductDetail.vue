<!--
  ProductDetail.vue — Single product page
  Demonstrates: route params, watching route changes, async data loading
-->
<template>
  <div class="product-detail-page">
    <RouterLink to="/" class="back-link">← Back to Products</RouterLink>

    <!-- Loading -->
    <div v-if="store.loading" class="loading">
      <p>Loading product...</p>
    </div>

    <!-- Error -->
    <div v-else-if="store.error" class="error">
      <p>{{ store.error }}</p>
      <RouterLink to="/" class="btn btn-primary">Back to Products</RouterLink>
    </div>

    <!-- Product Detail -->
    <div v-else-if="store.currentProduct" class="product-detail">
      <div class="product-detail-grid">
        <img
          :src="store.currentProduct.image"
          :alt="store.currentProduct.name"
          class="detail-image"
        />
        <div class="detail-info">
          <span class="detail-category">{{ store.currentProduct.category }}</span>
          <h2 class="detail-name">{{ store.currentProduct.name }}</h2>
          <div class="detail-rating">
            {{ ratingStars }} ({{ store.currentProduct.rating }}/5)
          </div>
          <p class="detail-price">${{ store.currentProduct.price.toFixed(2) }}</p>
          <p class="detail-description">{{ store.currentProduct.description }}</p>
          <button class="btn btn-primary">Add to Cart</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, watch } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { useProductStore } from '../stores/productStore';

const route = useRoute();
const store = useProductStore();

const ratingStars = computed(() => {
  if (!store.currentProduct) return '';
  const full = Math.floor(store.currentProduct.rating);
  const half = store.currentProduct.rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
});

// Watch route param to fetch product data
// immediate: true triggers on component mount
watch(
  () => route.params.id,
  (newId) => {
    if (newId) {
      store.fetchProductById(newId);
    }
  },
  { immediate: true }
);
</script>

<style scoped>
.back-link {
  display: inline-block;
  margin-bottom: 1.5rem;
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 500;
}

.back-link:hover {
  text-decoration: underline;
}

.product-detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: start;
}

@media (max-width: 768px) {
  .product-detail-grid {
    grid-template-columns: 1fr;
  }
}

.detail-image {
  width: 100%;
  border-radius: 8px;
  object-fit: cover;
}

.detail-category {
  font-size: 0.8rem;
  text-transform: uppercase;
  color: var(--color-primary);
  font-weight: 600;
}

.detail-name {
  margin: 0.5rem 0;
  font-size: 1.8rem;
}

.detail-rating {
  font-size: 1rem;
  color: #f5a623;
  margin-bottom: 0.5rem;
}

.detail-price {
  font-size: 2rem;
  font-weight: 700;
  margin: 1rem 0;
}

.detail-description {
  font-size: 1rem;
  line-height: 1.6;
  color: var(--color-text-light);
  margin-bottom: 1.5rem;
}

.loading,
.error {
  text-align: center;
  padding: 3rem 1rem;
  color: var(--color-text-light);
}

.error {
  color: #e74c3c;
}
</style>
