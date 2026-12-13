<script setup lang="ts">
import { withBase } from 'vitepress'

const projects = [
  {
    name: 'AuraBot 主框架',
    description: '查看核心、内置插件和控制台源码。',
    href: 'https://github.com/aureth-labs/dsh-aurabot/tree/v2',
    icon: 'M12 3 2 8l10 5 10-5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  },
  {
    name: 'DeepSeek Harness',
    description: '下载宿主，了解工作区和插件系统。',
    href: 'https://github.com/deepseek-ai/deepseek-harness',
    icon: 'M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M8 21h8 M12 18v3 M7 9l2 2-2 2 M12 13h4',
  },
  {
    name: '插件模板',
    description: '从自动回复示例开始，构建并发布插件。',
    href: 'https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template',
    icon: 'M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 4l-4 16',
  },
  {
    name: '社区插件',
    description: '参考 WebQQ、订阅推送和数据库的实现。',
    href: 'https://github.com/shangxueink/dsh-aurabot-qq-market-dev-plugins',
    icon: 'M3 5h6a3 3 0 1 1 6 0h6v6a3 3 0 1 0 0 6v4h-6a3 3 0 1 0-6 0H3v-5a3 3 0 1 0 0-6z',
  },
  {
    name: '插件市场',
    description: '查询市场收录清单、版本和下载索引。',
    href: 'https://github.com/aureth-labs/dsh-aurabot-qq-market-dev/tree/market',
    icon: 'M3 10l2-6h14l2 6 M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0 M5 13v7h14v-7 M10 20v-4h4v4',
  },
  {
    name: '文档源码',
    description: '修订教程、补充截图或改进本站主题。',
    href: 'https://github.com/aureth-labs/dsh-aurabot-qq-docs',
    icon: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  },
]
</script>

<template>
  <main class="projects">
    <h1>项目链接</h1>
    <ul>
      <li v-for="project in projects" :key="project.href">
        <a :href="project.href" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="project.icon" /></svg>
          <span>{{ project.name }}</span>
          <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
          <small>{{ project.description }}</small>
        </a>
      </li>
    </ul>
    <nav aria-label="辅助资料">
      <a :href="withBase('/llms.txt')">插件开发指南 · llms.txt</a>
      <a :href="withBase('/deepseekharness.txt')">Harness 独立部署说明</a>
    </nav>
  </main>
</template>

<style scoped>
.projects {
  max-width: 900px;
  min-height: calc(100svh - var(--vp-nav-height));
  padding: clamp(40px, 7vh, 88px) 24px;
  margin: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 32px;
}
h1 {
  text-align: center;
  font-size: clamp(28px, 4vw, 36px);
  font-weight: 700;
  line-height: 1.3;
}
ul {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
li a {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 8px 12px;
  height: 100%;
  padding: 22px 24px;
  border-radius: var(--ab-radius);
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
}
li a:is(:hover, :focus-visible) {
  border-color: var(--vp-c-brand-1);
}
svg {
  width: 23px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  color: var(--vp-c-brand-1);
}
.arrow {
  width: 17px;
  color: var(--vp-c-text-3);
}
span {
  font-size: 18px;
  font-weight: 600;
}
small {
  grid-column: 2 / -1;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 32px;
  color: var(--vp-c-brand-1);
  font-size: 14px;
}
nav a:hover { text-decoration: underline; }
@media (max-width: 740px) {
  .projects { gap: 24px; padding: 32px 16px; }
  ul { grid-template-columns: 1fr; gap: 12px; }
  li a { padding: 16px; gap: 5px 10px; }
  small { grid-column: 1 / -1; }
}
</style>
