<script setup>
import { onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import SectionHeading from "./SectionHeading.vue";
import portraitPhoto from "../assets/portrait.webp";
import "../styles/about.css";

const intro = useTemplateRef("intro");
const portrait = useTemplateRef("portrait");
const introEntered = ref(false);
const portraitEntered = ref(false);
let observer;

onMounted(() => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reducedMotion || !("IntersectionObserver" in window)) return;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        if (entry.target === intro.value) {
          introEntered.value = true;
        } else {
          portraitEntered.value = true;
        }
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.16 },
  );

  observer.observe(intro.value);
  observer.observe(portrait.value);
});

onUnmounted(() => observer?.disconnect());
</script>

<template>
  <section id="about" class="section about" aria-labelledby="about-title">
    <div class="wrap">
      <div
        ref="intro"
        class="about-content"
        :class="{ 'about-entered': introEntered }"
      >
        <SectionHeading
          heading-id="about-title"
          label="關於我"
          title="About Me"
        />
        <h3>從釐清需求，到寫成能運作的流程。</h3>
        <p>
          我是曹志宗，曾在就業服務中心協助求職者釐清需求、媒合職缺，也和不同單位協作、追蹤案件進度。這段經驗讓我習慣先問清楚需求，再把事情一步步跟到完成。
        </p>
        <p>
          在「資展國際 Java 全端班」培訓時，在團隊專題「KICKS
          球鞋交易暨競標平台」中負責活動、行事曆與通知模組，在結訓後獨立開發了招募平台
          HireFlow。我喜歡把複雜的流程拆成清楚的規則，從
          API、資料設計一路做到使用者能操作的介面。
        </p>
      </div>

      <figure
        ref="portrait"
        class="portrait"
        :class="{ 'about-entered': portraitEntered }"
      >
        <img
          :src="portraitPhoto"
          width="620"
          height="1099"
          loading="lazy"
          decoding="async"
          alt="曹志宗站在林間步道上回頭看向鏡頭。"
        />
      </figure>
    </div>
  </section>
</template>
