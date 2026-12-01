<script setup>
import "../styles/header.css";

const sections = [
  { id: "about", label: "ABOUT ME" },
  { id: "skill", label: "SKILL" },
  { id: "experience", label: "Experience" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];
</script>

<template>
  <a class="skip-link" href="#main">跳到主要內容</a>

  <header class="site-header">
    <div class="wrap">
      <a class="wordmark" href="#top">
        <span aria-hidden="true">FT</span>
        Frank Tsao
      </a>

      <nav class="site-nav" aria-label="頁面導覽" lang="en">
        <a
          v-for="section in sections"
          :key="section.id"
          :href="`#${section.id}`"
        >
          {{ section.label }}
        </a>
      </nav>
    </div>
  </header>
</template>
