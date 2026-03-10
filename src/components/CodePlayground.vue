<script setup>
import { ref, watch, nextTick } from 'vue';
import hljs from 'highlight.js/lib/core';

const props = defineProps({
  initialCode: {
    type: String,
    required: true,
  },
});

const code = ref(props.initialCode);
const output = ref([]);
const isRunning = ref(false);
const editorRef = ref(null);

watch(
  () => props.initialCode,
  (newCode) => {
    code.value = newCode;
    output.value = [];
  }
);

const highlightedCode = () => {
  return hljs.highlight(code.value, { language: 'javascript' }).value;
};

const formatValue = (val) => {
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  if (typeof val === 'string') return val;
  if (typeof val === 'function') return val.toString();
  try {
    return JSON.stringify(val, null, 2);
  } catch {
    return String(val);
  }
};

const runCode = async () => {
  output.value = [];
  isRunning.value = true;

  const logs = [];

  const fakeConsole = {
    log: (...args) => {
      logs.push({ type: 'log', text: args.map(formatValue).join(' ') });
    },
    warn: (...args) => {
      logs.push({ type: 'warn', text: args.map(formatValue).join(' ') });
    },
    error: (...args) => {
      logs.push({ type: 'error', text: args.map(formatValue).join(' ') });
    },
    info: (...args) => {
      logs.push({ type: 'info', text: args.map(formatValue).join(' ') });
    },
  };

  try {
    // Strip import/export statements that can't run in eval
    let runnable = code.value
      .replace(/^\s*import\s+.*?from\s+['"].*?['"]\s*;?\s*$/gm, '// [import removed for runtime]')
      .replace(/^\s*export\s+(default\s+)?/gm, '');

    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const fn = new AsyncFunction('console', runnable);

    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Execution timed out (5s limit)')), 5000)
    );

    await Promise.race([fn(fakeConsole), timeout]);
  } catch (err) {
    logs.push({ type: 'error', text: `Error: ${err.message}` });
  }

  output.value = logs;
  isRunning.value = false;

  await nextTick();
  const outputEl = document.querySelector('.output-panel');
  if (outputEl) {
    outputEl.scrollTop = outputEl.scrollHeight;
  }
};

const resetCode = () => {
  code.value = props.initialCode;
  output.value = [];
};
</script>

<template>
  <div class="playground">
    <div class="playground-toolbar">
      <span class="toolbar-label">Code Editor</span>
      <div class="toolbar-actions">
        <button class="toolbar-btn reset-btn" @click="resetCode" title="Reset code">
          Reset
        </button>
        <button
          class="toolbar-btn run-btn"
          @click="runCode"
          :disabled="isRunning"
        >
          {{ isRunning ? 'Running...' : 'Run' }}
        </button>
      </div>
    </div>

    <div class="editor-wrapper">
      <pre class="editor-highlight" aria-hidden="true"><code class="hljs language-javascript" v-html="highlightedCode()"></code><br></pre>
      <textarea
        ref="editorRef"
        v-model="code"
        class="editor-textarea"
        spellcheck="false"
        autocomplete="off"
        autocorrect="off"
        autocapitalize="off"
      ></textarea>
    </div>

    <div class="output-section">
      <div class="output-toolbar">
        <span class="toolbar-label">Console Output</span>
        <button
          v-if="output.length"
          class="toolbar-btn clear-btn"
          @click="output = []"
        >
          Clear
        </button>
      </div>
      <div class="output-panel">
        <div v-if="!output.length" class="output-placeholder">
          Click <strong>Run</strong> to execute the code
        </div>
        <div
          v-for="(line, i) in output"
          :key="i"
          class="output-line"
          :class="`output-${line.type}`"
        >
          <span class="output-icon">
            <template v-if="line.type === 'error'">&#10007;</template>
            <template v-else-if="line.type === 'warn'">&#9888;</template>
            <template v-else>&gt;</template>
          </span>
          <pre class="output-text">{{ line.text }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.playground {
  border: 1px solid #30363d;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 1.5rem;
}

/* Toolbar */
.playground-toolbar,
.output-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  background: #161b22;
  border-bottom: 1px solid #30363d;
}

.toolbar-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #8b949e;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.toolbar-actions {
  display: flex;
  gap: 0.5rem;
}

.toolbar-btn {
  padding: 0.3rem 0.85rem;
  border: 1px solid #30363d;
  border-radius: 5px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.run-btn {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
}

.run-btn:hover:not(:disabled) {
  filter: brightness(1.15);
}

.run-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.reset-btn {
  background: transparent;
  color: #8b949e;
}

.reset-btn:hover {
  color: #c9d1d9;
  border-color: #8b949e;
}

.clear-btn {
  background: transparent;
  color: #8b949e;
  padding: 0.2rem 0.6rem;
  font-size: 0.75rem;
}

.clear-btn:hover {
  color: #c9d1d9;
}

/* Editor with overlay for syntax highlighting */
.editor-wrapper {
  position: relative;
  background: #0d1117;
}

.editor-highlight,
.editor-textarea {
  font-family: 'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'Consolas', monospace;
  font-size: 0.85rem;
  line-height: 1.7;
  padding: 1.25rem;
  margin: 0;
  white-space: pre;
  overflow-x: auto;
  border: none;
  tab-size: 2;
}

.editor-highlight {
  pointer-events: none;
}

.editor-highlight code {
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
}

.editor-textarea {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  color: transparent;
  caret-color: #e6edf3;
  resize: none;
  outline: none;
  -webkit-text-fill-color: transparent;
}

.editor-textarea::selection {
  background: rgba(56, 139, 253, 0.3);
  -webkit-text-fill-color: transparent;
}

/* Output */
.output-section {
  border-top: 1px solid #30363d;
}

.output-panel {
  background: #0d1117;
  min-height: 60px;
  max-height: 300px;
  overflow-y: auto;
  padding: 0.75rem 1rem;
}

.output-placeholder {
  color: #484f58;
  font-size: 0.85rem;
  padding: 0.5rem 0;
}

.output-line {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.2rem 0;
  border-bottom: 1px solid #21262d;
  font-size: 0.85rem;
}

.output-line:last-child {
  border-bottom: none;
}

.output-icon {
  flex-shrink: 0;
  width: 1rem;
  text-align: center;
  margin-top: 0.1rem;
}

.output-log {
  color: #c9d1d9;
}

.output-log .output-icon {
  color: #484f58;
}

.output-warn {
  color: #d29922;
  background: rgba(187, 128, 9, 0.08);
}

.output-error {
  color: #f85149;
  background: rgba(248, 81, 73, 0.08);
}

.output-info {
  color: #58a6ff;
}

.output-text {
  margin: 0;
  font-family: 'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'Consolas', monospace;
  font-size: inherit;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
