# Vue 3 Introduction — Product Catalog

A learning project for a QA team sharing session covering JavaScript fundamentals and Vue 3 development.

## Tech Stack

- **Vue 3** — Progressive JavaScript framework
- **Vite** — Fast build tool with hot module reload
- **Pinia** — State management for Vue
- **Vue Router** — Client-side routing
- **MirageJS** — Mock API server (no backend needed)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
├── lessons/                  # Standalone JS lesson files (run with Node)
│   ├── 01-variables-and-types.js
│   ├── 02-functions.js
│   ├── 03-arrays-and-objects.js
│   ├── 04-destructuring-and-spread.js
│   ├── 05-helper-module.mjs
│   ├── 05-modules-import-export.mjs
│   ├── 06-promises-and-async-await.js
│   └── 07-array-methods-for-vue.js
├── src/
│   ├── main.js               # App entry point
│   ├── App.vue               # Root component
│   ├── router/index.js       # Route definitions
│   ├── stores/productStore.js # Pinia store
│   ├── server/mirage.js      # MirageJS mock API
│   ├── components/
│   │   ├── ProductCard.vue           # Options API
│   │   ├── ProductCardComposition.vue # Composition API
│   │   ├── SearchFilter.vue
│   │   └── LifecycleDemo.vue
│   └── views/
│       ├── ProductList.vue
│       └── ProductDetail.vue
└── slides/session-outline.md  # Presenter talking points
```

## Running Lesson Files

Each lesson file is standalone and can be run with Node.js:

```bash
# Run a single lesson
node lessons/01-variables-and-types.js

# Run all lessons
for f in lessons/*.js lessons/*.mjs; do node "$f"; done
```

## Session Flow

1. **JavaScript Fundamentals** — Walk through `lessons/` files in terminal
2. **Vue 3 Intro** — SFC structure, Vite dev server, hot reload
3. **Options API vs Composition API** — Compare the two ProductCard components
4. **Template Syntax** — `v-for`, `v-if`, `v-show`, `v-model`, `v-bind`, `v-on`
5. **Lifecycle Hooks** — Toggle the LifecycleDemo component, observe console
6. **Pinia State Management** — Walk through productStore
7. **Async Data + MirageJS** — Mock server, Network tab, data flow

See [slides/session-outline.md](slides/session-outline.md) for detailed presenter notes.

## Key Concepts Demonstrated

| Concept | Where to Find It |
|---------|------------------|
| Options API | `ProductCard.vue` |
| Composition API (`<script setup>`) | `ProductCardComposition.vue` |
| Reactive State (`ref`, `computed`) | `productStore.js` |
| Two-way Binding (`v-model`) | `SearchFilter.vue` |
| Conditional Rendering (`v-if`/`v-show`) | `ProductList.vue` |
| List Rendering (`v-for`) | `ProductList.vue` |
| Route Params & Navigation | `ProductDetail.vue` |
| Lifecycle Hooks | `LifecycleDemo.vue` |
| Async Data Fetching | `productStore.js` |
| Mock API | `server/mirage.js` |
