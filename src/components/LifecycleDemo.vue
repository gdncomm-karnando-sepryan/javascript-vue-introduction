<!--
  LifecycleDemo.vue — Lifecycle Hooks Demo
  Toggle this component on/off to see mount/unmount hooks fire.
  Open your browser console to see the logs!
-->
<template>
  <div class="lifecycle-demo">
    <h3>Lifecycle Demo Component</h3>
    <p>Counter: {{ counter }}</p>
    <button class="btn btn-primary" @click="counter++">Increment</button>
    <p class="hint">Open the browser console to see lifecycle hook logs!</p>
  </div>
</template>

<script setup>
import {
  ref,
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted,
} from 'vue';

const counter = ref(0);

const log = (hook) => {
  console.log(
    `%c[LifecycleDemo] ${hook}`,
    'color: #42b883; font-weight: bold;',
    `counter = ${counter.value}`
  );
};

// --- Creation Phase ---
// <script setup> itself runs during setup (equivalent to created/beforeCreate)
log('setup (equivalent to created)');

// --- Mounting Phase ---
onBeforeMount(() => {
  log('onBeforeMount — DOM not yet available');
});

onMounted(() => {
  log('onMounted — DOM is ready, can access elements');
});

// --- Update Phase ---
onBeforeUpdate(() => {
  log('onBeforeUpdate — reactive data changed, DOM not yet updated');
});

onUpdated(() => {
  log('onUpdated — DOM has been re-rendered');
});

// --- Unmount Phase ---
onBeforeUnmount(() => {
  log('onBeforeUnmount — component is about to be removed');
});

onUnmounted(() => {
  log('onUnmounted — component has been removed, cleanup done');
});
</script>

<style scoped>
.lifecycle-demo {
  border: 2px dashed var(--color-primary);
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
  background: #f0faf5;
}

.lifecycle-demo h3 {
  margin-top: 0;
  color: var(--color-primary);
}

.hint {
  font-size: 0.8rem;
  color: var(--color-text-light);
  margin-top: 1rem;
}
</style>
