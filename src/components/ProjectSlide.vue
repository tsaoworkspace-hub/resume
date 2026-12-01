<script setup>
defineProps({
  project: { type: Object, required: true },
  active: { type: Boolean, required: true },
});

defineEmits(["open-screenshot"]);
</script>

<template>
  <article
    class="slide"
    :inert="!active"
    :aria-hidden="active ? undefined : 'true'"
    :aria-labelledby="`${project.id}-title`"
  >
    <div>
      <p class="project-type">{{ project.role }}</p>
      <h3 :id="`${project.id}-title`" class="project-title" lang="en">
        {{ project.name }}
      </h3>
      <p class="project-subtitle">{{ project.headline }}</p>
      <p class="project-copy">{{ project.description }}</p>
      <ul class="project-stack" :aria-label="`${project.name} 技術`">
        <li v-for="technology in project.stack" :key="technology">
          {{ technology }}
        </li>
      </ul>
      <a
        class="project-link"
        :href="project.repository"
        target="_blank"
        rel="noopener"
        :aria-label="`查看 ${project.name} 的 GitHub 原始碼`"
      >
        GitHub 原始碼
      </a>
    </div>

    <figure class="project-figure">
      <div class="project-image-frame">
        <img
          :src="project.screenshot.src"
          :width="project.screenshot.width"
          :height="project.screenshot.height"
          loading="lazy"
          decoding="async"
          :alt="project.screenshot.alt"
        />
      </div>
      <figcaption class="project-caption">
        <span>{{ project.screenshot.caption }}</span>
        <button
          type="button"
          class="plain-button"
          aria-haspopup="dialog"
          aria-controls="image-viewer"
          :aria-label="`放大 ${project.name} 截圖`"
          @click="$emit('open-screenshot', project.screenshot)"
        >
          放大畫面
        </button>
      </figcaption>
    </figure>
  </article>
</template>
