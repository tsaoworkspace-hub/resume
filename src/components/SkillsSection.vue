<script setup>
import SectionHeading from "./SectionHeading.vue";
import deskPhoto from "../assets/desk.webp";
import "../styles/skills.css";

const skills = [
  {
    title: "後端與權限",
    description:
      "設計 REST API、實作角色權限與流程規則，並用測試驗證後端邏輯。",
    technologies: "Java 17 · Spring Boot · Spring Security · JUnit 5",
  },
  {
    title: "資料與通知",
    description: "建模招募流程與通知狀態，讓寄信工作在背景執行，失敗可重試。",
    technologies: "Spring Data JPA · PostgreSQL · SQL Server · Redis Stream",
  },
  {
    title: "前端與服務整合",
    description: "用 Vue 3 串接後端 API，也整合 Google 行事曆授權與同步。",
    technologies: "Vue 3 · Axios · Google Calendar API · OAuth 2.0",
  },
];
</script>

<template>
  <section
    id="skill"
    class="section skills photo-section"
    aria-labelledby="skill-title"
  >
    <div class="wrap">
      <SectionHeading heading-id="skill-title" label="實作技能" title="SKILL" />
      <div class="skill-grid">
        <article v-for="skill in skills" :key="skill.title" class="skill">
          <h3>{{ skill.title }}</h3>
          <p>{{ skill.description }}</p>
          <p class="skill-tools">{{ skill.technologies }}</p>
        </article>
      </div>
    </div>
    <img
      class="section-backdrop"
      :src="deskPhoto"
      width="1540"
      height="1025"
      loading="lazy"
      decoding="async"
      alt=""
    />
  </section>
</template>
