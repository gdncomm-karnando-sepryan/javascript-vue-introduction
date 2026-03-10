<script setup>
import { RouterLink } from 'vue-router';
import { lessons } from '../data/lessons.js';
</script>

<template>
  <div class="lessons-index">
    <h2>JavaScript Lessons</h2>
    <p class="lessons-intro">
      Fundamentals you need before diving into Vue 3.
    </p>

    <div class="lessons-grid">
      <RouterLink
        v-for="lesson in lessons"
        :key="lesson.id"
        :to="`/lessons/${lesson.slug}`"
        class="lesson-card"
      >
        <span class="lesson-number">{{ lesson.id }}</span>
        <h3>{{ lesson.title }}</h3>
        <p>{{ lesson.description }}</p>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.lessons-index {
  max-width: 900px;
  margin: 0 auto;
}

.lessons-index h2 {
  font-size: 1.6rem;
  color: var(--color-primary);
  margin-bottom: 0.25rem;
}

.lessons-intro {
  color: var(--color-text-light);
  margin-bottom: 1.5rem;
}

.lessons-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

.lesson-card {
  display: block;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.lesson-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.15);
}

.lesson-number {
  display: inline-block;
  background: var(--color-primary);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
  margin-bottom: 0.5rem;
}

.lesson-card h3 {
  margin: 0 0 0.35rem;
  font-size: 1.1rem;
}

.lesson-card p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-text-light);
  line-height: 1.4;
}
</style>
