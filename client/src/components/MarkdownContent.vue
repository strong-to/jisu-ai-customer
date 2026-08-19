<!-- 助手消息 Markdown 渲染 -->
<template>
  <div class="md-body" v-html="html" />
</template>

<script setup>
import { computed } from 'vue';
import { renderMarkdown } from '../utils/markdown.js';

const props = defineProps({
  content: { type: String, default: '' },
});

const html = computed(() => renderMarkdown(props.content));
</script>
