<!--
  ProductCard.vue — Options API Version
  Demonstrates: data, props, computed, methods, template syntax
-->
<template>
  <div class="product-card" @click="goToDetail">
    <img :src="product.image" :alt="product.name" class="product-image" />
    <div class="product-info">
      <span class="product-category">{{ product.category }}</span>
      <h3 class="product-name">{{ product.name }}</h3>
      <div class="product-rating">{{ ratingStars }} ({{ product.rating }})</div>
      <p class="product-price">{{ formattedPrice }}</p>
      <button class="btn btn-primary" @click.stop="toggleFavorite">
        {{ isFavorite ? '♥ Favorited' : '♡ Favorite' }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductCard',

  // Props — data passed from parent component
  props: {
    product: {
      type: Object,
      required: true,
    },
  },

  // Data — component's reactive state
  data() {
    return {
      isFavorite: false,
    };
  },

  // Computed — derived values that auto-update
  computed: {
    formattedPrice() {
      return `$${this.product.price.toFixed(2)}`;
    },

    ratingStars() {
      const full = Math.floor(this.product.rating);
      const half = this.product.rating % 1 >= 0.5 ? 1 : 0;
      const empty = 5 - full - half;
      return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
    },
  },

  // Methods — functions callable from template
  methods: {
    toggleFavorite() {
      this.isFavorite = !this.isFavorite;
      console.log(
        `[Options API] ${this.product.name}: favorite = ${this.isFavorite}`
      );
    },

    goToDetail() {
      this.$router.push(`/product/${this.product.id}`);
    },
  },
};
</script>

<style scoped>
.product-card {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  background: white;
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.product-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-info {
  padding: 1rem;
}

.product-category {
  font-size: 0.75rem;
  text-transform: uppercase;
  color: var(--color-primary);
  font-weight: 600;
}

.product-name {
  margin: 0.25rem 0;
  font-size: 1.1rem;
}

.product-rating {
  font-size: 0.85rem;
  color: #f5a623;
  margin-bottom: 0.5rem;
}

.product-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0.5rem 0;
}
</style>
