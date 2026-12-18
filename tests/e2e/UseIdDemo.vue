<script setup lang="ts">
import { ref } from 'vue';

import { useId } from '@uilo/kit-use-id';

const defaultId = useId();
const customId = useId('field');
const tick = ref(0);

const rerender = () => {
  tick.value += 1;
};
</script>

<template>
  <main id="use-id-demo" class="demo">
    <section class="demo__section">
      <h2 class="demo__title">默认前缀</h2>
      <label id="use-id-default-label" :for="defaultId">默认 ID</label>
      <input :id="defaultId" aria-label="默认 ID" />
      <p id="use-id-default-value">{{ defaultId }}</p>
    </section>

    <section class="demo__section">
      <h2 class="demo__title">自定义前缀</h2>
      <label id="use-id-custom-label" :for="customId">自定义 ID</label>
      <input :id="customId" aria-label="自定义 ID" />
      <p id="use-id-custom-value">{{ customId }}</p>
    </section>

    <section class="demo__section">
      <button id="use-id-rerender" type="button" @click="rerender">重新渲染</button>
      <p id="use-id-tick">{{ tick }}</p>
    </section>
  </main>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  justify-items: start;
}

.demo__section {
  display: grid;
  gap: var(--uilo-space-2);
  justify-items: start;
}

.demo__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
