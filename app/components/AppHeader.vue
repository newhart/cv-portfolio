<script setup lang="ts">
const isMenuOpen = ref(false);
const route = useRoute();
const { language, messages } = useLanguage();

const navLinks = computed(() => [
  { href: "/", label: messages.value.navigation.home, current: route.path === "/" && !route.hash },
  { href: "/projects", label: messages.value.navigation.projects, current: route.path === "/projects" },
  { href: "/about", label: messages.value.navigation.about, current: route.path === "/about" },
  { href: "/contacts", label: messages.value.navigation.contact, current: route.path === "/contacts" },
]);

const closeMenu = () => {
  isMenuOpen.value = false;
};

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") closeMenu();
};

watch(() => route.fullPath, closeMenu);

// Lock page scroll while the mobile menu is open.
watch(isMenuOpen, (open) => {
  if (import.meta.client) document.body.style.overflow = open ? "hidden" : "";
});

onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
});
</script>

<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <a class="logo" href="/" :aria-label="messages.brandHome">
        <img class="logo__mark" src="/img/logo.png" alt="" width="16" height="16" />
        <span>Haritiana</span>
      </a>

      <button
        type="button"
        class="nav-toggle"
        :aria-expanded="isMenuOpen"
        aria-controls="primary-navigation"
        :aria-label="isMenuOpen ? messages.navigation.closeMenu : messages.navigation.openMenu"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="nav-toggle__bar" />
        <span class="nav-toggle__bar" />
        <span class="nav-toggle__bar" />
      </button>

      <nav
        id="primary-navigation"
        class="nav-wrapper"
        :class="{ 'nav-wrapper--open': isMenuOpen }"
        :aria-label="messages.navigation.primary"
      >
        <ul class="nav">
          <li v-for="(link, index) in navLinks" :key="link.href" :style="{ '--i': index }">
            <a
              :href="link.href"
              :aria-current="link.current ? 'page' : undefined"
              @click="closeMenu"
            >
              <span>#</span>{{ link.label }}
            </a>
          </li>
        </ul>
        <label class="sr-only" for="language-select">{{ messages.language }}</label>
        <select id="language-select" v-model="language" class="language-select" :style="{ '--i': navLinks.length }">
          <option value="FR">FR</option>
          <option value="EN">EN</option>
        </select>
      </nav>
    </div>
    <div class="nav-backdrop" :class="{ 'nav-backdrop--visible': isMenuOpen }" aria-hidden="true" @click="closeMenu" />
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  background: color-mix(in srgb, var(--color-bg) 85%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--color-border);
}

.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-height);
  width: 80%;
  max-width: 500px;
  padding-inline: 1rem;
}

.nav-wrapper {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-family: var(--font-mono);
  font-weight: 600;
  font-size: 0.55rem;
  color: var(--color-text);
  transition: color var(--transition-fast);
}

.logo:hover {
  color: var(--color-primary);
}

.logo__mark {
  width: var(--icon-size-brand);
  height: var(--icon-size-brand);
  object-fit: contain;
}

.language-select {
  border: 0;
  border-radius: 0;
  padding: 0.25rem 1rem 0.25rem 0;
  color: var(--color-text-muted);
  background: transparent;
  font-family: var(--font-mono);
  font-size: 0.4rem;
  cursor: pointer;
}

.language-select option {
  color: var(--color-text);
  background: var(--color-bg);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.nav {
  display: flex;
  flex-direction: row;
  gap: 0.45rem;
}

.nav a {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 0.2em;
  font-family: var(--font-mono);
  font-size: 0.4rem;
  color: var(--color-text-muted);
  padding-block: var(--space-2);
  white-space: nowrap;
  transition: color var(--transition-fast);
}

.nav a span {
  color: var(--color-primary);
}

.nav a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  transition: width var(--transition-base);
}

.nav a:hover,
.nav a[aria-current="page"] {
  color: var(--color-text);
}

.nav a:hover::after,
.nav a[aria-current="page"]::after {
  width: 100%;
}

.nav-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 36px;
  height: 36px;
  padding: 0;
}

.nav-toggle__bar {
  width: 100%;
  height: 2px;
  background: var(--color-text);
  transition: transform var(--transition-fast), opacity var(--transition-fast);
}

.nav-toggle[aria-expanded="true"] .nav-toggle__bar:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.nav-toggle[aria-expanded="true"] .nav-toggle__bar:nth-child(2) {
  opacity: 0;
}

.nav-toggle[aria-expanded="true"] .nav-toggle__bar:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

@media (min-width: 900px) {
  .site-header__inner {
    height: 56px;
    width: 100%;
    max-width: var(--container);
  }

  .nav-wrapper {
    gap: 1rem;
  }

  .logo {
    font-size: 0.8rem;
  }

  .nav {
    gap: 0.9rem;
  }

  .nav a {
    font-size: 0.62rem;
  }

  .language-select {
    font-size: 0.58rem;
  }
}

.nav-backdrop {
  display: none;
}

@media (max-width: 899px) {
  .nav-toggle {
    display: flex;
    align-items: center;
    position: relative;
    z-index: 2;
    margin-right: -0.4rem;
    border-radius: 4px;
    transition: background var(--transition-fast);
  }

  .nav-toggle:hover,
  .nav-toggle[aria-expanded="true"] {
    background: color-mix(in srgb, var(--color-primary) 14%, transparent);
  }

  .nav-toggle__bar {
    width: 20px;
    transition:
      transform 0.3s cubic-bezier(0.65, 0, 0.35, 1),
      opacity 0.2s ease,
      background 0.2s ease;
  }

  .nav-toggle[aria-expanded="true"] .nav-toggle__bar {
    background: var(--color-primary);
  }

  /* Drop-down panel under the header */
  .nav-wrapper {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 1.25rem 10% 1.75rem;
    background: var(--color-bg);
    border-bottom: 1px solid var(--color-border);
    box-shadow: 0 18px 40px rgb(0 0 0 / 35%);
    clip-path: inset(0 0 100% 0);
    visibility: hidden;
    transition:
      clip-path 0.4s cubic-bezier(0.65, 0, 0.35, 1),
      visibility 0s linear 0.4s;
  }

  .nav-wrapper--open {
    clip-path: inset(0 0 0 0);
    visibility: visible;
    transition:
      clip-path 0.4s cubic-bezier(0.65, 0, 0.35, 1),
      visibility 0s;
  }

  .nav {
    flex-direction: column;
    gap: 0;
  }

  /* Links slide in one after another */
  .nav li,
  .language-select {
    opacity: 0;
    transform: translateX(-16px);
    transition:
      opacity 0.25s ease,
      transform 0.25s ease;
  }

  .nav-wrapper--open .nav li,
  .nav-wrapper--open .language-select {
    opacity: 1;
    transform: translateX(0);
    transition:
      opacity 0.35s ease calc(0.12s + var(--i) * 0.06s),
      transform 0.35s ease calc(0.12s + var(--i) * 0.06s);
  }

  .nav a {
    display: flex;
    width: 100%;
    padding-block: 0.85rem;
    font-size: 1rem;
    border-bottom: 1px solid var(--color-border);
  }

  .nav a::after {
    display: none;
  }

  .nav a[aria-current="page"] {
    color: var(--color-primary);
  }

  .language-select {
    align-self: flex-start;
    margin-top: 1.1rem;
    padding: 0.4rem 1.6rem 0.4rem 0.6rem;
    border: 1px solid var(--color-border);
    font-size: 0.85rem;
  }

  .nav-backdrop {
    display: block;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    height: 100vh;
    z-index: 0;
    background: rgb(0 0 0 / 55%);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
  }

  .nav-backdrop--visible {
    opacity: 1;
    pointer-events: auto;
  }
}
</style>
