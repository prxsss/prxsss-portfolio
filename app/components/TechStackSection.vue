<script setup lang="ts">
import { stackGroups } from '~/data/portfolio';

const techIcons: Record<string, string> = {
  TypeScript: 'devicon:typescript',
  JavaScript: 'devicon:javascript',
  Python: 'devicon:python',
  SQL: 'devicon:azuresqldatabase',
  Java: 'devicon:java',
  'C#': 'devicon:csharp',
  Dart: 'devicon:dart',
  'Vue.js': 'devicon:vuejs',
  Nuxt: 'devicon:nuxt',
  React: 'devicon:react',
  Angular: 'devicon:angularjs',
  'Tailwind CSS': 'devicon:tailwindcss',
  Pinia: 'logos:pinia',
  Zustand: 'devicon:zustand',
  Flutter: 'devicon:flutter',
  'Node.js': 'devicon:nodejs',
  'Express.js': 'devicon:express',
  'Socket.IO': 'devicon:socketio',
  'Spring Boot': 'devicon:spring',
  '.NET Web API': 'devicon:dotnetcore',
  PostgreSQL: 'devicon:postgresql',
  MongoDB: 'devicon:mongodb',
  'SQL Server': 'devicon:microsoftsqlserver',
  'Drizzle ORM': 'material-icon-theme:drizzle',
  Mongoose: 'devicon:mongoose',
  Git: 'devicon:git',
  'GitHub Actions': 'devicon:githubactions',
  AWS: 'devicon:amazonwebservices-wordmark',
  Docker: 'devicon:docker',
  Vercel: 'devicon:vercel',
  Render: 'simple-icons:render',
  Bruno: 'devicon:bruno',
};
</script>

<template>
  <div class="stack-list">
    <article
      v-for="group in stackGroups"
      :key="group.title"
      class="stack-group"
    >
      <h3>{{ group.title }}</h3>
      <div class="stack-items">
        <SkillBadge v-for="item in group.items" :key="item">
          <Icon
            v-if="techIcons[item]"
            :name="techIcons[item]"
            aria-hidden="true"
            class="stack-icon"
          />
          <span>{{ item }}</span>
        </SkillBadge>
      </div>
    </article>
  </div>
</template>

<style scoped>
.stack-list {
  display: grid;
  gap: 1.35rem;
}

.stack-group {
  display: grid;
  gap: 0.9rem;
  align-items: start;
  padding-block: 0.25rem 0.8rem;
}

h3 {
  margin: 0;
  color: var(--color-text);
  font-size: 1rem;
  line-height: 1.3;
}

.stack-items {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 0.6rem;
  min-width: 0;
}

.stack-icon {
  width: 1rem;
  height: 1rem;
  flex: 0 0 auto;
}

:deep(.skill-badge) {
  gap: 0.42rem;
}

@media (max-width: 560px) {
  .stack-group {
    gap: 0.7rem;
  }
}
</style>
