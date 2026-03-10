<script setup>
import { computed, watch, nextTick, ref } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { lessons, findLessonBySlug } from '../data/lessons.js';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import 'highlight.js/styles/github-dark.min.css';

hljs.registerLanguage('javascript', javascript);

const route = useRoute();
const codeRef = ref(null);

const lesson = computed(() => findLessonBySlug(route.params.slug));

const currentIndex = computed(() =>
  lessons.findIndex((l) => l.slug === route.params.slug)
);

const prevLesson = computed(() =>
  currentIndex.value > 0 ? lessons[currentIndex.value - 1] : null
);

const nextLesson = computed(() =>
  currentIndex.value < lessons.length - 1 ? lessons[currentIndex.value + 1] : null
);

const highlightedCode = computed(() => {
  if (!lesson.value) return '';
  return hljs.highlight(lesson.value.code, { language: 'javascript' }).value;
});

watch(
  () => route.params.slug,
  async () => {
    await nextTick();
    if (codeRef.value) {
      codeRef.value.scrollTop = 0;
    }
  }
);
</script>

<template>
  <div class="lesson-view" v-if="lesson">
    <RouterLink to="/lessons" class="back-link">&larr; All Lessons</RouterLink>

    <div class="lesson-header">
      <span class="lesson-number">Lesson {{ lesson.id }}</span>
      <h2>{{ lesson.title }}</h2>
      <p class="lesson-desc">{{ lesson.description }}</p>
    </div>

    <div class="code-container" ref="codeRef">
      <pre><code class="hljs language-javascript" v-html="highlightedCode"></code></pre>
    </div>

    <nav class="lesson-nav">
      <RouterLink
        v-if="prevLesson"
        :to="`/lessons/${prevLesson.slug}`"
        class="nav-btn"
      >
        &larr; {{ prevLesson.title }}
      </RouterLink>
      <span v-else></span>

      <RouterLink
        v-if="nextLesson"
        :to="`/lessons/${nextLesson.slug}`"
        class="nav-btn"
      >
        {{ nextLesson.title }} &rarr;
      </RouterLink>
    </nav>
  </div>

  <div v-else class="not-found">
    <h2>Lesson not found</h2>
    <RouterLink to="/lessons">Back to lessons</RouterLink>
  </div>
</template>

<style scoped>
.lesson-view {
  max-width: 900px;
  margin: 0 auto;
}

.back-link {
  display: inline-block;
  margin-bottom: 1rem;
  color: var(--color-primary);
  text-decoration: none;
  font-size: 0.9rem;
}

.back-link:hover {
  text-decoration: underline;
}

.lesson-header {
  margin-bottom: 1.25rem;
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

.lesson-header h2 {
  margin: 0 0 0.25rem;
  font-size: 1.5rem;
}

.lesson-desc {
  margin: 0;
  color: var(--color-text-light);
  font-size: 0.9rem;
}

.code-container {
  border-radius: 8px;
  overflow-x: auto;
  margin-bottom: 1.5rem;
  border: 1px solid #30363d;
}

.code-container pre {
  margin: 0;
  padding: 1.5rem;
}

.code-container code {
  font-family: 'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'Consolas', monospace;
  font-size: 0.85rem;
  line-height: 1.7;
  white-space: pre;
}

.lesson-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-top: 1px solid var(--color-border);
}

.nav-btn {
  color: var(--color-primary);
  text-decoration: none;
  font-size: 0.9rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  transition: border-color 0.2s;
}

.nav-btn:hover {
  border-color: var(--color-primary);
}

.not-found {
  text-align: center;
  padding: 3rem 1rem;
}

.not-found a {
  color: var(--color-primary);
}
</style>
