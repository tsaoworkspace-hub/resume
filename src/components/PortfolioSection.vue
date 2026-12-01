<script setup>
import { nextTick, ref, useTemplateRef } from "vue";
import BaseDialog from "./BaseDialog.vue";
import ProjectSlide from "./ProjectSlide.vue";
import SectionHeading from "./SectionHeading.vue";
import { projects } from "../data/projects.js";
import "../styles/portfolio.css";

const activeIndex = ref(0);
const announcement = ref("");
const selectedScreenshot = ref(null);
const imageViewer = useTemplateRef("imageViewer");

function changeProject(step) {
  const count = projects.length;
  activeIndex.value = (activeIndex.value + step + count) % count;
  const project = projects[activeIndex.value];
  announcement.value = `第 ${activeIndex.value + 1} 件作品，共 ${count} 件。${project.name}`;
}

async function openScreenshot(screenshot) {
  selectedScreenshot.value = screenshot;
  await nextTick();
  imageViewer.value.open();
}
</script>

<template>
  <section
    id="portfolio"
    class="section portfolio"
    aria-labelledby="portfolio-title"
  >
    <div class="wrap">
      <div class="portfolio-heading">
        <SectionHeading
          heading-id="portfolio-title"
          label="精選作品"
          title="Portfolio"
        />

        <div
          class="carousel-controls"
          @keydown.left.prevent="changeProject(-1)"
          @keydown.right.prevent="changeProject(1)"
        >
          <button
            type="button"
            class="carousel-arrow"
            aria-label="上一個作品"
            aria-controls="project-slides"
            @click="changeProject(-1)"
          >
            <span aria-hidden="true">←</span>
          </button>
          <span class="project-counter" aria-hidden="true">
            {{ activeIndex + 1 }} / {{ projects.length }}
          </span>
          <button
            type="button"
            class="carousel-arrow"
            aria-label="下一個作品"
            aria-controls="project-slides"
            @click="changeProject(1)"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <p class="sr-only" aria-live="polite">{{ announcement }}</p>
      <div class="carousel-window">
        <div
          id="project-slides"
          class="slides"
          :style="{ '--slide-offset': `-${activeIndex * 100}%` }"
        >
          <ProjectSlide
            v-for="(project, index) in projects"
            :key="project.id"
            :project="project"
            :active="activeIndex === index"
            @open-screenshot="openScreenshot"
          />
        </div>
      </div>
    </div>

    <BaseDialog
      id="image-viewer"
      ref="imageViewer"
      class="image-viewer"
      :title="selectedScreenshot?.title ?? '作品截圖'"
    >
      <img
        v-if="selectedScreenshot"
        :src="selectedScreenshot.src"
        :width="selectedScreenshot.width"
        :height="selectedScreenshot.height"
        :alt="selectedScreenshot.alt"
      />
    </BaseDialog>
  </section>
</template>
