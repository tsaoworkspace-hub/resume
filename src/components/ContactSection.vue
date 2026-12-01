<script setup>
import { ref, useTemplateRef } from "vue";
import BaseDialog from "./BaseDialog.vue";
import SectionHeading from "./SectionHeading.vue";
import githubMark from "../assets/github-mark.svg";
import "../styles/contact.css";

const email = "tsaoworkspace@gmail.com";
const composeUrl = new URL("https://mail.google.com/mail/");
composeUrl.search = new URLSearchParams({ view: "cm", fs: "1", to: email });

const emailDialog = useTemplateRef("emailDialog");
const addressInput = useTemplateRef("addressInput");
const copyFeedback = ref("");

function openEmail() {
  copyFeedback.value = "";
  emailDialog.value.open();
}

async function copyAddress() {
  try {
    await navigator.clipboard.writeText(email);
    copyFeedback.value = "已複製信箱地址。";
  } catch {
    addressInput.value.focus();
    addressInput.value.select();
    copyFeedback.value = "已選取地址，請手動複製。";
  }
}
</script>

<template>
  <section id="contact" class="section contact" aria-labelledby="contact-title">
    <div class="wrap">
      <SectionHeading
        heading-id="contact-title"
        label="聯絡方式"
        title="Contact"
      />
      <div class="contact-links">
        <button
          type="button"
          class="button button-primary"
          aria-haspopup="dialog"
          aria-controls="email-dialog"
          @click="openEmail"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3.8 7 8.2 6 8.2-6" />
          </svg>
          Email
        </button>
        <a
          class="button button-outline"
          href="https://github.com/tsaoworkspace-hub"
          target="_blank"
          rel="noopener"
        >
          <img :src="githubMark" width="16" height="16" alt="" />
          GitHub 個人頁
        </a>
      </div>
    </div>

    <BaseDialog
      id="email-dialog"
      ref="emailDialog"
      class="email-dialog"
      title="Email"
    >
      <label for="email-address">收件地址</label>
      <div class="email-address-row">
        <input
          id="email-address"
          ref="addressInput"
          type="text"
          readonly
          :value="email"
        />
        <button
          type="button"
          class="button button-outline"
          @click="copyAddress"
        >
          複製地址
        </button>
      </div>
      <p class="copy-feedback" role="status">{{ copyFeedback }}</p>
      <a
        class="button button-primary"
        :href="composeUrl.href"
        target="_blank"
        rel="noopener"
      >
        在 Gmail 撰寫
      </a>
    </BaseDialog>
  </section>
</template>
