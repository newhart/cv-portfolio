<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  tags: string[];
  href: string;
  image: string;
  index: number;
}>();
</script>

<template>
  <article class="project-card" v-reveal="index">
    <a class="project-card__link" :href="href" target="_blank" rel="noopener noreferrer">
      <img
        class="project-card__image"
        :src="projectImage(image).src"
        :srcset="projectImage(image).srcset"
        sizes="(min-width: 640px) 50vw, 100vw"
        width="960"
        height="619"
        :alt="`Aperçu de ${title}`"
        loading="lazy"
        decoding="async"
      />
      <div class="project-card__content">
        <div class="project-card__top">
          <span class="project-card__index">{{ String(index + 1).padStart(2, "0") }}</span>
          <span class="project-card__arrow" aria-hidden="true">↗</span>
        </div>
        <h3 class="project-card__title">{{ title }}</h3>
        <p class="project-card__desc">{{ description }}</p>
        <ul class="project-card__tags">
          <li v-for="tag in tags" :key="tag">{{ tag }}</li>
        </ul>
      </div>
    </a>
  </article>
</template>

<style scoped>
.project-card {
  min-width: 0;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 2px;
  transition:
    opacity var(--transition-slow),
    transform var(--transition-slow),
    border-color var(--transition-base),
    background var(--transition-base);
}

.project-card.reveal {
  opacity: 0;
  transform: translateY(36px) scale(0.98);
}

.project-card.reveal.is-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.project-card__link {
  display: flex;
  height: 100%;
  flex-direction: column;
  color: inherit;
  text-decoration: none;
}

.project-card__image {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1.55;
  object-fit: cover;
  object-position: top center;
  background: var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.project-card__content {
  display: flex;
  height: 100%;
  flex-direction: column;
  padding: 0.8rem;
}

.project-card:hover {
  border-color: var(--color-primary);
  background: color-mix(in srgb, var(--color-primary) 4%, var(--color-surface));
}

.project-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.65rem;
}

.project-card__index {
  font-family: var(--font-mono);
  color: var(--color-primary);
  font-size: var(--fs-small);
}

.project-card__arrow {
  color: var(--color-text-muted);
  transition: transform var(--transition-base), color var(--transition-base);
}

.project-card__arrow {
  color: var(--color-primary);
  font-family: var(--font-mono);
}

.project-card__title {
  font-size: 1rem;
  margin-bottom: var(--space-2);
}

.project-card__desc {
  color: var(--color-text-muted);
  font-size: var(--fs-small);
  margin-bottom: var(--space-4);
  flex-grow: 1;
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.project-card__tags li {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-gray);
  background: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: 2px;
  padding: 0.2em 0.5em;
}

@media (prefers-reduced-motion: reduce) {
  .project-card.reveal,
  .project-card.reveal.is-visible {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
