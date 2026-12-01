<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import mountains from "../assets/mountains.webp";
import "../styles/hero.css";

const nameInterval = 5000;
const greetings = [
  { language: "zh-Hant", greeting: "您好，我是", name: "曹志宗" },
  { language: "en", greeting: "HELLO, I’M", name: "Frank Tsao" },
];
const activeGreeting = ref(0);
let motionPreference;
let timer;

function updateRotation() {
  window.clearInterval(timer);

  if (!motionPreference.matches) {
    timer = window.setInterval(() => {
      activeGreeting.value = (activeGreeting.value + 1) % greetings.length;
    }, nameInterval);
  }
}

onMounted(() => {
  motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  motionPreference.addEventListener("change", updateRotation);
  updateRotation();
});

onUnmounted(() => {
  window.clearInterval(timer);
  motionPreference?.removeEventListener("change", updateRotation);
});
</script>

<template>
  <section class="hero photo-section" aria-labelledby="owner">
    <div class="wrap">
      <div class="hero-copy">
        <div class="hero-rule" aria-hidden="true"></div>
        <h1 id="owner" class="sr-only">
          曹志宗 <span lang="en">Frank Tsao</span>
        </h1>

        <div class="identity" aria-hidden="true">
          <div
            v-for="(greeting, index) in greetings"
            :key="greeting.language"
            class="identity-face"
            :class="{ 'is-current': activeGreeting === index }"
            :lang="greeting.language"
          >
            <p class="greeting">{{ greeting.greeting }}</p>
            <p class="display-name">{{ greeting.name }}</p>
          </div>
        </div>

        <p class="hero-role">後端／全端開發</p>
        <p class="hero-description">
          我用 Java 和 Spring Boot 開發 API，也用 Vue 3
          串接前端。期待後端或全端開發的機會，並願意依團隊與專案需求學習新的程式語言與框架。
        </p>
      </div>
    </div>

    <img
      class="section-backdrop"
      :src="mountains"
      width="1740"
      height="1160"
      fetchpriority="high"
      decoding="async"
      alt=""
    />
  </section>
</template>
