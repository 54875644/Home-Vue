<template>
  <div class="background"></div>
    <Home />
  <footer>
    <span>© {{ footerYear }} Made in <a :href="footerLink">{{ footerName }}</a></span>
    <a v-if="icpNumber" href="https://beian.miit.gov.cn/" target="_blank">{{ icpNumber }}</a>
    <a v-if="policenumber" :href="`https://beian.mps.gov.cn/#/query/webSearch?police=${policenumber}`" target="_blank" class="police_link">
      <span class="police_img"></span> {{ policenumber }}
    </a>
  </footer>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Home from './components/Home.vue';

const isMonthMode = new URLSearchParams(window.location.search).has('月绒溪');
const footerName = ref(
  isMonthMode
    ? (import.meta.env.VITE_APP_ALT_FOOTER_NAME || import.meta.env.VITE_APP_USER_NAME)
    : (import.meta.env.VITE_APP_FOOTER_NAME || import.meta.env.VITE_APP_USER_NAME)
);
const footerLink = isMonthMode
  ? (import.meta.env.VITE_APP_ALT_FOOTER_LINK || 'https://54875644.xyz')
  : (import.meta.env.VITE_APP_FOOTER_LINK || 'https://54875644.xyz/?月绒溪');
const footerYear = ref(import.meta.env.VITE_APP_FOOTER_YEAR || '2026');
const icpNumber = ref(import.meta.env.VITE_APP_ICP_NUMBER);
const policenumber = ref(import.meta.env.VITE_APP_POLICE_NUMBER);

onMounted(() => {
  if (!isMonthMode) return;
  const title = import.meta.env.VITE_APP_ALT_TITLE;
  if (title) document.title = title;
  const description = import.meta.env.VITE_APP_ALT_DESCRIPTION;
  const descriptionEl = document.querySelector('meta[name="description"]');
  if (description && descriptionEl) descriptionEl.setAttribute('content', description);
  const keywords = import.meta.env.VITE_APP_ALT_KEYWORDS;
  const keywordsEl = document.querySelector('meta[name="keywords"]');
  if (keywords && keywordsEl) keywordsEl.setAttribute('content', keywords);
  const favicon = import.meta.env.VITE_APP_ALT_FAVICON;
  const iconEl = document.querySelector('link[rel="icon"]');
  if (favicon && iconEl) iconEl.setAttribute('href', favicon);
});
</script>