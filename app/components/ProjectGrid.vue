<script setup lang="ts">
import { projects } from '~/data/portfolio'
</script>

<template>
  <div class="project-list">
    <ProjectCard v-for="project in projects" :key="project.title" :project="project" />
  </div>
</template>

<style scoped>
.project-list {
  display: grid;
  gap: 0.65rem;
}
</style>
