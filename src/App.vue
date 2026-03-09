<script setup>
import { RouterView, RouterLink } from 'vue-router';
</script>

<template>
  <div id="app-wrapper">
    <header class="app-header">
      <RouterLink to="/" class="logo-link">
        <h1>Product Catalog</h1>
      </RouterLink>
      <p class="subtitle">Vue 3 + Vite + Pinia + Vue Router Demo</p>
    </header>

    <main class="app-main">
      <RouterView />
    </main>

    <footer class="app-footer">
      <p>Built for QA Team Sharing Session</p>
    </footer>
  </div>
</template>

<style scoped>
.app-header {
  text-align: center;
  padding: 1.5rem 1rem;
  border-bottom: 1px solid var(--color-border);
}

.logo-link {
  text-decoration: none;
  color: inherit;
}

.logo-link h1 {
  margin: 0;
  font-size: 1.8rem;
  color: var(--color-primary);
}

.subtitle {
  margin: 0.25rem 0 0;
  font-size: 0.9rem;
  color: var(--color-text-light);
}

.app-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
  min-height: calc(100vh - 200px);
}

.app-footer {
  text-align: center;
  padding: 1rem;
  font-size: 0.85rem;
  color: var(--color-text-light);
  border-top: 1px solid var(--color-border);
}
</style>
