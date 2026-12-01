<script setup>
defineProps({
  headingId: { type: String, required: true },
  label: { type: String, required: true },
  title: { type: String, required: true },
});
</script>

<template>
  <div class="section-heading">
    <p class="section-label">{{ label }}</p>
    <h2 :id="headingId" class="section-title" lang="en">{{ title }}</h2>
  </div>
</template>
