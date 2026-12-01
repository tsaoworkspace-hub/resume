<script setup>
import SectionHeading from "./SectionHeading.vue";
import "../styles/experience.css";

const experiences = [
  {
    period: "2020–2022",
    title: "業務相關工作",
    description: "接觸客戶、了解需求並協調後續處理。",
  },
  {
    period: "2023.02–2026.05",
    title: "就業服務中心業務輔導員",
    description: "協助職缺媒合、追蹤案件，並和不同單位協作。",
  },
  {
    period: "2026.05–2026.10",
    title: "資展國際 Java 全端培訓",
    description: "完成 KICKS 團隊專題，負責活動、行事曆與通知。",
  },
  {
    period: "近期作品",
    title: "HireFlow 個人全端專案",
    description: "實作從人力需求簽核到 Offer 回覆的招募流程。",
  },
];
</script>

<template>
  <section
    id="experience"
    class="section experience"
    aria-labelledby="experience-title"
  >
    <div class="wrap">
      <SectionHeading
        heading-id="experience-title"
        label="職涯經歷"
        title="Experience"
      />
      <ol class="timeline">
        <li v-for="experience in experiences" :key="experience.title">
          <p class="timeline-period">{{ experience.period }}</p>
          <h3>{{ experience.title }}</h3>
          <p class="timeline-description">{{ experience.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
