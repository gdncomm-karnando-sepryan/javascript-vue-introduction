# Vue 3 Sharing Session — Presenter Outline

## Session Overview
**Duration:** ~60-90 minutes
**Audience:** QA team (some JavaScript familiarity assumed)
**Goal:** Understand JavaScript fundamentals and Vue 3 basics through a hands-on product catalog app.

---

## Part 1: JavaScript Fundamentals (20-25 min)

### 1.1 Variables & Types (3 min)
- `node lessons/01-variables-and-types.js`
- Key points: `let` vs `const`, primitive types, template literals, `===` vs `==`

### 1.2 Functions (3 min)
- `node lessons/02-functions.js`
- Key points: arrow functions, `this` context (important for Options API), callbacks

### 1.3 Arrays & Objects (4 min)
- `node lessons/03-arrays-and-objects.js`
- Key points: object literals, iteration, immutability with spread operator

### 1.4 Destructuring & Spread (3 min)
- `node lessons/04-destructuring-and-spread.js`
- Key points: object/array destructuring, rest params, function param destructuring

### 1.5 Modules (3 min)
- `node lessons/05-modules-import-export.mjs`
- Key points: named exports, default exports, how Vue components use modules

### 1.6 Promises & Async/Await (4 min)
- `node lessons/06-promises-and-async-await.js`
- Key points: async/await syntax, try/catch, Promise.all, real-world fetch pattern

### 1.7 Array Methods for Vue (4 min)
- `node lessons/07-array-methods-for-vue.js`
- Key points: `.map()`, `.filter()`, `.find()`, `.reduce()` — all used in the app

---

## Part 2: Vue 3 Introduction (15-20 min)

### 2.1 What is Vue? (2 min)
- Progressive framework for building UIs
- Component-based architecture
- Reactive data binding

### 2.2 Project Setup & Vite (3 min)
- Show `package.json`, `vite.config.js`, `index.html`
- Start dev server: `npm run dev`
- Demonstrate hot module reload (edit App.vue, save, see instant update)

### 2.3 Single File Components (5 min)
- Open `App.vue` — explain `<template>`, `<script>`, `<style>` sections
- Show how `<style scoped>` works
- Explain component registration and imports

### 2.4 Template Syntax (5 min)
- Open `ProductList.vue` and `ProductCard.vue`
- **v-for:** Rendering product list
- **v-if / v-else-if / v-else:** Loading/error/empty states
- **v-show:** Clear button in SearchFilter
- **v-model:** Search input two-way binding
- **v-bind (`:`):** Dynamic attributes (`:src`, `:class`, `:key`)
- **v-on (`@`):** Event handling (`@click`, `@click.stop`)

---

## Part 3: Options API vs Composition API (10 min)

### 3.1 Options API (5 min)
- Open `ProductCard.vue`
- Walk through: `props`, `data()`, `computed`, `methods`
- Explain `this` context
- Note: this is the "classic" Vue style

### 3.2 Composition API (5 min)
- Open `ProductCardComposition.vue` side-by-side
- Walk through: `defineProps`, `ref()`, `computed()`, regular functions
- Explain `<script setup>` sugar
- Compare: same template, different script approach
- Toggle between them in the app using the checkbox

---

## Part 4: Lifecycle Hooks (5 min)

- Click "Show Lifecycle Demo" button
- Open browser console
- Observe: `setup`, `onBeforeMount`, `onMounted`
- Click "Increment" — observe `onBeforeUpdate`, `onUpdated`
- Click "Hide Lifecycle Demo" — observe `onBeforeUnmount`, `onUnmounted`
- Discuss when each hook is useful (e.g., `onMounted` for API calls)

---

## Part 5: State Management with Pinia (10 min)

### 5.1 Store Structure (5 min)
- Open `stores/productStore.js`
- Explain: state (`ref`), getters (`computed`), actions (async functions)
- Show how `filteredProducts` computed reacts to search/category changes

### 5.2 Store in Components (5 min)
- Show `useProductStore()` usage in `ProductList.vue` and `SearchFilter.vue`
- Demonstrate: change search → grid updates instantly
- Demonstrate: navigate to detail → back → filters are preserved (global state)

---

## Part 6: Routing & Async Data (10 min)

### 6.1 Vue Router (3 min)
- Open `router/index.js`
- Explain route definitions, dynamic params (`:id`)
- Show `RouterLink` and `RouterView` in `App.vue`

### 6.2 MirageJS Mock Server (3 min)
- Open `server/mirage.js`
- Explain: seed data, route handlers, artificial delay
- Show Network tab in DevTools — intercepts fetch calls

### 6.3 Data Flow (4 min)
- Walk through the full flow:
  1. Component mounts → calls `store.fetchProducts()`
  2. Store action → `fetch('/api/products')` → MirageJS intercepts
  3. MirageJS returns data → store updates `products` ref
  4. Computed `filteredProducts` recalculates → template re-renders

---

## Q&A (5-10 min)

Suggested discussion topics:
- When to use Options API vs Composition API?
- How does this compare to other frameworks (React, Angular)?
- How would you test Vue components?
- What would change in a real production app? (real API, auth, error boundaries)
