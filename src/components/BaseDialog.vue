<script setup>
import { useTemplateRef } from "vue";
import "../styles/dialog.css";

defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
});

const dialog = useTemplateRef("dialog");

function open() {
  dialog.value.showModal();
}

defineExpose({ open });
</script>

<template>
  <dialog :id="id" ref="dialog" class="dialog" :aria-labelledby="`${id}-title`">
    <div class="dialog-heading">
      <h2 :id="`${id}-title`">{{ title }}</h2>
      <form method="dialog">
        <button type="submit" autofocus>關閉</button>
      </form>
    </div>
    <slot />
  </dialog>
</template>
