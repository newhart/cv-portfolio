<script setup lang="ts">
import { portfolio } from "~/data/portfolio";

const featuredTitles = ["Wipicut", "Oxentt Business", "Stay to Stay", "Noah Voyages"];

const { language, messages } = useLanguage();

const projects = computed(() => {
  const lang = language.value === "EN" ? "EN" : "FR";
  return featuredTitles
    .map((title) => portfolio.projects.find((project) => project.title === title))
    .filter((project) => project !== undefined)
    .map((project) => ({
      title: project.title,
      description: project.description[lang],
      tags: [...project.technologies[lang]],
      image: project.image,
      href: project.href,
    }));
});
</script>

<template>
  <section id="works" class="works section">
    <div class="container">
      <p class="section-eyebrow" :aria-label="messages.works.eyebrow" v-reveal>
        <TypingText :text="messages.works.eyebrow" />
      </p>
      <h2 class="section-title" v-reveal>{{ messages.works.title }}</h2>

      <div class="works__grid">
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.title"
          :index="index"
          v-bind="project"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.works__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

@media (min-width: 640px) {
  .works__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
